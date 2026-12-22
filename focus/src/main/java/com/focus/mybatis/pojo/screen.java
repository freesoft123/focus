package com.focus.mybatis.pojo;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.io.Serializable;
import java.util.Date;

/**
 * 大屏对应的实体类
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class screen implements Serializable {
    private static final long serialVersionUID = 1L;
    private Integer id;            // id
    private String title;    // 大屏标题
    private String info;    // 大屏简介
    private String backgroundUrl;    // 大屏截图
    private Integer status;  // 发布状态
    private String createAuthor;  //创建人
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private Date createTime;    // 创建时间
    private String updateAuthor;  //更新人
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private Date updateTime;    // 更新时间
    private Integer locked;  // 锁屏状态
    private String password;  //密码
    private String config;    // 大屏配置
    private String component;    // 大屏组件
}

