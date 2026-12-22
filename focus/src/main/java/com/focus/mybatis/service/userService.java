package com.focus.mybatis.service;

import com.focus.mybatis.pojo.media;
import com.focus.mybatis.pojo.user;

import java.util.Date;
import java.util.List;

public interface userService {
    List<user> userByPage(String search, Integer pageBegin, Integer pageSize);
    Integer userCount(String search);
    user getUserByUsername(String username);
    user getUserByPhone(String phone);
    user getUserById(Integer id);
    void updateUser(user user);
    boolean confirmPassword(Integer id, String password);
    boolean updatePassword(Integer id, String oldpassword, String newpassword);
    void updateLoginTime(Integer id, Date loginTime);
    void updateStatus(Integer id, Integer status);
    Integer insertUserByPassword(String username, String password);
    Integer insertUserByPhone(String phone);
    Integer insertUser(String username, String password, String phone);
    void deleteUser(Integer id);
}
