package com.focus.mybatis.service;

import com.focus.mybatis.pojo.media;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface mediaService {
    List<media> mediaByPage(String type, String search, Integer pageBegin, Integer pageSize);
    Integer mediaCount(String type, String search);
    Integer insertMedia(media media);
    void deleteMedia(Integer id);
    void mediaUpload(MultipartFile mediaFile, String folder) throws IOException;
}
