package com.focus.mybatis.dao;

import com.focus.mybatis.pojo.user;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.Date;
import java.util.List;

@Mapper
public interface userMapper {
    List<user> userByPage(@Param("search")String search, @Param("pageBegin")Integer pageBegin, @Param("pageSize")Integer pageSize);
    Integer userCount(@Param("search") String search);
    user getUserByUsername(@Param("username") String username);
    user getUserByPhone(@Param("phone") String phone);
    user getUserById(@Param("id") Integer id);
    Integer updateUser(@Param("user") user user);
    Integer updatePassword(@Param("id") Integer id, @Param("password") String password);
    Integer updateLoginTime(@Param("id") Integer id, @Param("loginTime") Date loginTime);
    Integer updateStatus(@Param("id") Integer id, @Param("status") Integer status);
    Integer insertUser(@Param("user") user user);
    void deleteUser(@Param("id")Integer id);
}
