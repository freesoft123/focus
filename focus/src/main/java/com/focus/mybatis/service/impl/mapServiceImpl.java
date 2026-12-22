package com.focus.mybatis.service.impl;


import com.focus.mybatis.dao.mapMapper;
import com.focus.mybatis.pojo.map;
import com.focus.mybatis.service.mapService;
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
@Service("mapService")
public class mapServiceImpl implements mapService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private mapMapper mapper;

    private String dirPath = System.getenv().getOrDefault(
            "FOCUS_UPLOAD_DIR",
            System.getProperty("java.io.tmpdir")
    );

    @Transactional(readOnly = true)
    @Override
    public List<map> mapByPage(String search, Integer pageBegin, Integer pageSize) {
        return mapper.mapByPage(search, pageBegin, pageSize);
    }

    @Transactional(readOnly = true)
    @Override
    public Integer mapCount(String search) {
        return mapper.mapCount(search);
    }

    @Transactional(readOnly = false)
    @Override
    public Integer insertMap(map map) {
        return mapper.insertMap(map);
    }

    @Transactional(readOnly = false)
    @Override
    public void deleteMap(Integer id) { mapper.deleteMap(id); }

    @Override
    public void mapUpload(MultipartFile mapFile, String folder) throws IOException {
        String fileName = mapFile.getOriginalFilename();
        String filePath = dirPath + "/" + folder + "/" + fileName;
        File dirFile = new File(filePath);
        if (!dirFile.exists()) {
            dirFile.mkdirs();
        }
        mapFile.transferTo(dirFile);
    }
}
