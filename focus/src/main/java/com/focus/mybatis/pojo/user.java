package com.focus.mybatis.pojo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.io.Serializable;
import java.util.Date;

/**
 * 用户对应的实体类
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class user implements Serializable {
    private static final long serialVersionUID = 1L;
    private Integer id;            // id
    private String  username;    // 用户名
    private String  password;    // 密码
    private String phone;    // 手机号
    private String  email;    // 邮箱
    private String  avatar;  // 头像存储路径
    private Integer status;            // 用户状态
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private Date    regTime;    // 注册时间
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private Date    loginTime;    // 最近一次登录时间
    private String  profile;  // 简介

}
