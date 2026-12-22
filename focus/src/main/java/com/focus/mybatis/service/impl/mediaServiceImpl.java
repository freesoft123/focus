package com.focus.mybatis.service.impl;

import com.focus.mybatis.dao.mediaMapper;
import com.focus.mybatis.pojo.media;
import com.focus.mybatis.service.mediaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.List;

@Transactional(propagation = Propagation.REQUIRED, isolation = Isolation.DEFAULT)
@Service("mediaService")
public class mediaServiceImpl implements mediaService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private mediaMapper mapper;

    private String dirPath = System.getenv().getOrDefault(
            "FOCUS_UPLOAD_DIR",
            System.getProperty("java.io.tmpdir")
    );

    @Transactional(readOnly = true)
    @Override
    public List<media> mediaByPage(String type, String search, Integer pageBegin, Integer pageSize) {
        return mapper.mediaByPage(type, search, pageBegin, pageSize);
    }

    @Transactional(readOnly = true)
    @Override
    public Integer mediaCount(String type, String search) {
        return mapper.mediaCount(type, search);
    }

    @Transactional(readOnly = false)
    @Override
    public Integer insertMedia(media media) {
        return mapper.insertMedia(media);
    }

    @Transactional(readOnly = false)
    @Override
    public void deleteMedia(Integer id) { mapper.deleteMedia(id); }

    @Override
    public void mediaUpload(MultipartFile mediaFile, String folder) throws IOException {
        String fileName = mediaFile.getOriginalFilename();
        //String suffix = fileName.substring(fileName.lastIndexOf("."));//截取扩展名
        String filePath = dirPath + "/" + folder + "/" + fileName;
        File dirFile = new File(filePath);
        if (!dirFile.exists()) {
            dirFile.mkdirs();
        }
        mediaFile.transferTo(dirFile);
    }

}
