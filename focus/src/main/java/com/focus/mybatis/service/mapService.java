package com.focus.mybatis.service;

import com.focus.mybatis.pojo.map;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface mapService {
    List<map> mapByPage(String search, Integer pageBegin, Integer pageSize);
    Integer mapCount(String search);
    Integer insertMap(map map);
    void deleteMap(Integer id);
    void mapUpload(MultipartFile mapFile, String folder) throws IOException;
}
