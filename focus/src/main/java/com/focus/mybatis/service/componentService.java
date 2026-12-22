package com.focus.mybatis.service;

import com.focus.mybatis.pojo.component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface componentService {
    List<component> componentByPage(String search, Integer pageBegin, Integer pageSize);
    Integer componentCount(String search);
    Integer insertComponent(component component);
    Integer updateComponent(component component);
    void deleteComponent(Integer id);
    void componentUpload(MultipartFile componentFile, String folder) throws IOException;
}
