package com.focus.screen.controller;

import com.focus.mybatis.pojo.screen;
import com.focus.mybatis.pojo.screenCategory;
import com.focus.mybatis.pojo.screenInfo;
import com.focus.mybatis.pojo.user;
import com.focus.mybatis.service.screenService;
import com.focus.mybatis.service.userService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Controller
public class screenResponse {

    @Autowired
    @Qualifier("screenService")
    private screenService screenService;
    @Autowired
    @Qualifier("userService")
    private userService userService;

    @RequestMapping(value = "/screen/list")
    @ResponseBody
    public Object findScreenByPage(@RequestParam String screenCategory, @RequestParam String search, @RequestParam Integer current, @RequestParam Integer size) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (screenService.CategoryExist(screenCategory) > 0) {
            Integer total = screenService.screenCount(screenCategory,search);
            resultMsg.put("total", total);
            List<screenInfo> screenList = screenService.screenByPage(screenCategory,search,(current-1)*size,size);
            resultMsg.put("records", screenList);
        } else {
            Integer total = 0;
            resultMsg.put("total", total);
        }
        return resultMsg;
    }

    @RequestMapping(value = "/category/list")
    @ResponseBody
    public Object findScreenCategory() throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        List<screenCategory> categoryList = screenService.getScreenCategory();
        resultMsg.put("categoryList", categoryList);
        return resultMsg;
    }

    @RequestMapping(value = "/screen/save")
    @ResponseBody
    public Object saveScreen(@RequestParam String screenCategory,@RequestBody screen screen) throws Exception {
        System.out.println("存储的大屏为：" + screen.getTitle());
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (screenService.CategoryExist(screenCategory) > 0) {
            if (screen.getId() == 0) {
                screenService.insertScreen(screenCategory,screen);
                resultMsg.put("screenID", screen.getId());
            } else {
                if (screenService.screenExist(screenCategory,screen.getId()) >0) {
                    screenService.updateScreen(screenCategory,screen);
                    resultMsg.put("screenID", screen.getId());
                } else {
                    screenService.insertScreen(screenCategory,screen);
                    resultMsg.put("screenID", screen.getId());
                }
            }
        } else {
            resultMsg.put("screenID", 0);
        }
        return resultMsg;
    }

    @RequestMapping(value = "/screen/status")
    @ResponseBody
    public Object updateStatus(@RequestParam String screenCategory,@RequestBody screen screen) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (screenService.CategoryExist(screenCategory) > 0) {
            if (screen.getId() != 0) {
                if (screenService.screenExist(screenCategory,screen.getId()) >0) {
                    screenService.updateStatus(screenCategory,screen);
                    resultMsg.put("screenID", screen.getId());
                } else {
                    resultMsg.put("screenID", 0);
                }
            } else {
                resultMsg.put("screenID", 0);
            }
        } else {
            resultMsg.put("screenID", 0);
        }
        return resultMsg;
    }

    @RequestMapping(value = "/screen/get")
    @ResponseBody
    public Object getScreen(@RequestParam String screenCategory,@RequestParam Integer screenID) throws Exception {
        screen screen = screenService.getScreen(screenCategory,screenID);
        return screen;
    }
    @RequestMapping(value = "/screen/delete")
    @ResponseBody
    public void deleteScreen(@RequestParam String screenCategory,@RequestParam Integer screenID) throws Exception {
        screenService.deleteScreen(screenCategory,screenID);
    }

    @RequestMapping(value = "/confirmScreenPassword")
    @ResponseBody
    public Object confirmPassword(@RequestParam String screenCategory,@RequestParam Integer screenID, @RequestParam String password) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if(screenService.confirmPassword(screenCategory, screenID, password)) {
            resultMsg.put("result", "OK");
        } else {
            resultMsg.put("result", "failure");
        }
        return resultMsg;
    }

    @RequestMapping(value = "/getUserInfo")
    @ResponseBody
    public Object getUserInfo(@RequestParam String username) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (Objects.isNull(username)) {
            throw new RuntimeException("用户名为空");
        }
        user user = userService.getUserByUsername(username);
        resultMsg.put("id", user.getId());
        resultMsg.put("phone", user.getPhone());
        resultMsg.put("email", user.getEmail());
        resultMsg.put("avatar", user.getAvatar());
        resultMsg.put("regTime", user.getRegTime());
        resultMsg.put("profile", user.getProfile());
        return resultMsg;
    }

    @RequestMapping(value = "/updateUserInfo")
    @ResponseBody
    public Object updateUserInfo(@RequestBody user user) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        userService.updateUser(user);
        resultMsg.put("result", "OK");
        return resultMsg;
    }

    @RequestMapping(value = "/updatePassword")
    @ResponseBody
    public Object updatePassword(@RequestParam Integer id, @RequestParam String oldpassword, @RequestParam String newpassword) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if(userService.updatePassword(id, oldpassword, newpassword)) {
            resultMsg.put("result", "OK");
        } else {
            resultMsg.put("result", "failure");
        }
        return resultMsg;
    }
}

