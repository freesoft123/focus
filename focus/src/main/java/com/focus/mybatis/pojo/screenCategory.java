package com.focus.mybatis.pojo;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

/**
 * 大屏类别对应的实体类
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class screenCategory implements Serializable {
    private static final long serialVersionUID = 1L;
    private Integer id;            // id
    private String name;    // 类别名称
    private String category;    // 大屏类别
}
