package com.focus.mybatis.pojo;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 可以连接的数据库类
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class dbInfo implements Serializable {
    private static final long serialVersionUID = 1L;
    private Integer id;            // id
    private String name;    // 数据库名称
    private String type;    // 数据库类型
    private String driver;  //数据库驱动
    private String url;    // 数据库连接地址
    private String username;  //用户名
    private String password;  //密码
}
