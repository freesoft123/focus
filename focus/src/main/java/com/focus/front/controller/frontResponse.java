package com.focus.front.controller;

import com.aliyuncs.utils.StringUtils;
import com.focus.front.security.JwtUtil;
import com.focus.front.security.LoginUser;
import com.focus.front.sms.SMSUtils;
import com.focus.front.sms.ValidateCodeUtils;
import com.focus.mybatis.pojo.user;
import com.focus.mybatis.service.userService;
import com.focus.redis.utils.RedisCache;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.*;
import java.util.concurrent.TimeUnit;

@Controller
public class frontResponse {
    @Autowired
    @Qualifier("userService")
    private userService userService;

    @Autowired
    private RedisCache redisCache;

    @Autowired
    private AuthenticationManager authenticationManager;

    /**
     * 方法描述 -> 登录接口
     * @Author: zcl
     * @Date: 2024/08/03
     */
    @RequestMapping(value = "/login")
    @ResponseBody
    public Object login(@RequestParam String username, @RequestParam String password) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        // 将表单数据封装到 UsernamePasswordAuthenticationToken
        UsernamePasswordAuthenticationToken usernamePasswordAuthenticationToken = new UsernamePasswordAuthenticationToken(username, password);
        // authenticate方法会调用loadUserByUsername
        Authentication authenticate;
        try {
            authenticate = authenticationManager.authenticate(usernamePasswordAuthenticationToken);
            if (Objects.isNull(authenticate)) {
                throw new RuntimeException("用户名或密码错误");
            }
            // 校验成功，强转对象，存入缓存
            LoginUser loginUser = (LoginUser) authenticate.getPrincipal();
            user user = loginUser.getUser();
            String redisKey = "login:" + user.getId();
            redisCache.setCacheObject(redisKey, loginUser);
            //更新登录时间
            Date loginTime = new Date();
            userService.updateLoginTime(user.getId(), loginTime);
            //存入SecurityContextHolder
            //TODO 获取权限信息封装到Authentication中
            UsernamePasswordAuthenticationToken authenticationToken =
                    new UsernamePasswordAuthenticationToken(loginUser,null,null);
            SecurityContextHolder.getContext().setAuthentication(authenticationToken);
            // 校验通过返回token
            String token = JwtUtil.createToken(user.getId(), user.getUsername());
            resultMsg.put("result", "OK");
            resultMsg.put("token", token);
        } catch (UsernameNotFoundException e) {
            resultMsg.put("ErrMsg", e.getMessage());
        } catch (RuntimeException e) {
            resultMsg.put("ErrMsg", e.getMessage());
        }
        return resultMsg;
    }
    /**
     * 方法描述 验证码登录接口
     * @Author: zcl
     * @Date: 2024/08/19
     */
    @RequestMapping(value = "/captchalogin")
    @ResponseBody
    public Object captchalogin(@RequestParam String targetPhone, @RequestParam String captcha) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        user user;
        // 先看下是否已经缓存了验证码
        String redisKey = "captcha:" + targetPhone;
        String myCaptcha = (String) redisCache.getCacheObject(redisKey);

        if (myCaptcha==null) {
            resultMsg.put("ErrMsg", "验证码未发送或已失效");
        } else {
            if (myCaptcha.equals(captcha)) {
                //验证成功，删除Redis中的验证码
                redisCache.deleteObject(redisKey);

                user = userService.getUserByPhone(targetPhone);
                // 用户不存在，注册新用户
                if (user == null) {
                    userService.insertUserByPhone(targetPhone);
                    user = userService.getUserByPhone(targetPhone);
                }
                //存入缓存
                LoginUser loginUser = new LoginUser(user, Collections.emptyList());
                redisKey = "login:" + user.getId();
                redisCache.setCacheObject(redisKey, loginUser);
                //更新登录时间
                Date loginTime = new Date();
                userService.updateLoginTime(user.getId(), loginTime);
                //存入SecurityContextHolder
                //TODO 获取权限信息封装到Authentication中
                UsernamePasswordAuthenticationToken authenticationToken =
                        new UsernamePasswordAuthenticationToken(loginUser,null,null);
                SecurityContextHolder.getContext().setAuthentication(authenticationToken);
                // 校验通过返回token
                String token = JwtUtil.createToken(user.getId(), user.getUsername());
                resultMsg.put("result", "OK");
                resultMsg.put("username", user.getUsername());
                resultMsg.put("token", token);
            } else {
                resultMsg.put("ErrMsg", "验证码验证错误");
            }
        }
        return resultMsg;
    }
    /**
     * 方法描述 -> 登出接口
     * @Author: zcl
     * @Date: 2024/08/09
     */
    @RequestMapping(value = "/tologout")
    @ResponseBody
    public Object logout() throws Exception {
        //获取登录用户信息
        //强转对象
        LoginUser loginUser = (LoginUser) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        user user = loginUser.getUser();
        String redisKey = "login:" + user.getId();
        //删除Redis中的用户数据
        redisCache.deleteObject(redisKey);
        //清空SecurityContextHolder
        SecurityContextHolder.clearContext();
        //返回
        Map<String, Object> map = new HashMap<>();
        map.put("result", "OK");
        return map;
    }
    /**
     * 方法描述 -> 注册接口
     * @Author: zcl
     * @Date: 2024/08/03
     */
    @RequestMapping(value = "/register")
    @ResponseBody
    public Object registerUser(@RequestParam String username, @RequestParam String password, @RequestParam String targetPhone, @RequestParam String captcha) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        // 先看下是否已经缓存了验证码
        String redisKey = "captcha:" + targetPhone;
        String myCaptcha = (String) redisCache.getCacheObject(redisKey);
        if (myCaptcha == null) {
            resultMsg.put("ErrMsg", "验证码未发送或已失效");
        }else {
            if (myCaptcha.equals(captcha)) {
                //验证成功，删除Redis中的验证码
                redisCache.deleteObject(redisKey);
                userService.insertUser(username, password, targetPhone);
                resultMsg.put("result", "OK");
            }else {
                resultMsg.put("ErrMsg", "验证码验证错误");
            }
        }
        return resultMsg;
    }

    /**
     * 方法描述 -> 发送验证码接口
     * @Author: zcl
     * @Date: 2024/08/018
     */
    @RequestMapping(value = "/sendSM")
    @ResponseBody
    public Object sendMsg(@RequestParam("targetPhone") String targetPhone) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        //1.判断手机号是否为空
        if (StringUtils.isEmpty(targetPhone)) {
            resultMsg.put("result", "failure");
            return resultMsg;
        }
        //2.随机生成六位验证码
        String code = ValidateCodeUtils.generateValidateCode(6).toString();

        //3.调用阿里云提供的短信服务
        SMSUtils.sendMessage("北京万龙波科技","SMS_489155108",targetPhone,code);

        //4.需要将生成的验证码保存到缓存中
        String redisKey = "captcha:" + targetPhone;
        redisCache.setCacheObject(redisKey, code, 5, TimeUnit.MINUTES);

        resultMsg.put("result", "OK");
        return resultMsg;
    }

}
