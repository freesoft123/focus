package com.focus.mybatis.service.impl;

import com.focus.mybatis.dao.userMapper;
import com.focus.mybatis.pojo.user;
import com.focus.mybatis.service.userService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Transactional(propagation = Propagation.REQUIRED, isolation = Isolation.DEFAULT)
@Service("userService")
public class userServiceImpl implements userService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private userMapper mapper;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * 随机生成指定长度字符码
     * @param length 长度
     * @return
     */
    private String generateCode4String(int length){
        Random rdm = new Random();
        String hash1 = Integer.toHexString(rdm.nextInt());
        String capstr = hash1.substring(0, length);
        return capstr;
    }

    @Transactional(readOnly = true)
    @Override
    public List<user> userByPage(String search, Integer pageBegin, Integer pageSize) {
        return mapper.userByPage(search, pageBegin, pageSize);
    }

    @Transactional(readOnly = true)
    @Override
    public Integer userCount(String search) {
        return mapper.userCount(search);
    }

    @Transactional(readOnly = true)
    @Override
    public user getUserByUsername(String username) {
        return mapper.getUserByUsername(username);
    }

    @Transactional(readOnly = true)
    @Override
    public user getUserByPhone(String phone) {
        return mapper.getUserByPhone(phone);
    }

    @Transactional(readOnly = true)
    @Override
    public user getUserById(Integer id) {
        return mapper.getUserById(id);
    }

    @Transactional(readOnly = false)
    @Override
    public void updateUser(user user) {
        if (Objects.isNull(user)) {
            throw new RuntimeException("用户为空");
        }
        mapper.updateUser(user);
    }

    @Transactional(readOnly = false)
    @Override
    public boolean confirmPassword(Integer id, String password) {
        user user = mapper.getUserById(id);
        if (Objects.isNull(user)){
            throw new UsernameNotFoundException("用户不存在!");
        }
        if(passwordEncoder.matches(password, user.getPassword())) {
            return true;
        } else {
            return false;
        }
    }

    @Transactional(readOnly = false)
    @Override
    public boolean updatePassword(Integer id, String oldpassword, String newpassword) {
        user user = mapper.getUserById(id);
        if (Objects.isNull(user)){
            throw new UsernameNotFoundException("用户不存在!");
        }
        if(passwordEncoder.matches(oldpassword, user.getPassword())) {
            String encodedPassword = passwordEncoder.encode(newpassword);
            mapper.updatePassword(id, encodedPassword);
            return true;
        } else {
            return false;
        }
    }

    @Transactional(readOnly = false)
    @Override
    public void updateLoginTime(Integer id, Date loginTime) {
        user user = mapper.getUserById(id);
        if (Objects.isNull(user)){
            throw new UsernameNotFoundException("用户不存在!");
        }
        mapper.updateLoginTime(id, loginTime);
    }

    @Transactional(readOnly = false)
    @Override
    public void updateStatus(Integer id, Integer status) {
        user user = mapper.getUserById(id);
        if (Objects.isNull(user)){
            throw new UsernameNotFoundException("用户不存在!");
        }
        mapper.updateStatus(id, status);
    }

    @Transactional(readOnly = false)
    @Override
    public Integer insertUserByPassword(String username, String password) {
        String encodedPassword = passwordEncoder.encode(password);
        Date regTime = new Date();
        user user = new user();
        user.setUsername(username);
        user.setPassword(encodedPassword);
        user.setAvatar("/avatar/default.png");
        user.setRegTime(regTime);
        user.setStatus(1);
        user.setProfile("这家伙很懒，什么都没留下");
        return mapper.insertUser(user);
    }
    @Transactional(readOnly = false)
    @Override
    public Integer insertUserByPhone(String phone) {
        String password = "password123";
        String encodedPassword = passwordEncoder.encode(password);
        Date regTime = new Date();
        user user = new user();
        user.setUsername("用户" + generateCode4String(8));
        user.setPassword(encodedPassword);
        user.setPhone(phone);
        user.setAvatar("/avatar/default.png");
        user.setRegTime(regTime);
        user.setStatus(1);
        user.setProfile("这家伙很懒，什么都没留下");
        return mapper.insertUser(user);
    }
    @Transactional(readOnly = false)
    @Override
    public Integer insertUser(String username, String password, String phone) {
        String encodedPassword = passwordEncoder.encode(password);
        Date regTime = new Date();
        user user = new user();
        user.setUsername(username);
        user.setPassword(encodedPassword);
        user.setPhone(phone);
        user.setAvatar("/avatar/default.png");
        user.setRegTime(regTime);
        user.setStatus(1);
        user.setProfile("这家伙很懒，什么都没留下");
        return mapper.insertUser(user);
    }
    @Transactional(readOnly = false)
    @Override
    public void deleteUser(Integer id) {
        if (id != 1) {
            mapper.deleteUser(id);
        }
    }
}
