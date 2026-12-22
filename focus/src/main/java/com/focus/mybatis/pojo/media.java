package com.focus.mybatis.pojo;


import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.io.Serializable;
import java.util.Date;

/**
 * 媒体对应的实体类
 */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class media implements Serializable {
    private static final long serialVersionUID = 1L;
    private Integer id;            // id
    private String name;    // 媒体名称
    private String type;    // 媒体类型
    private String size;    // 媒体大小
    private String path;  // 媒体路径
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private Date uploadTime;    // 上传时间
}
