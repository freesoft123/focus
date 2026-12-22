package com.focus.mybatis.service.impl;


import com.focus.mybatis.dao.componentMapper;
import com.focus.mybatis.pojo.component;;
import com.focus.mybatis.service.componentService;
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
@Service("componentService")
public class componentServiceImpl implements componentService {
    /**
     * 自动注入持久层Dao对象
     */
    @Autowired
    private componentMapper mapper;

    private String dirPath = System.getenv().getOrDefault(
            "FOCUS_UPLOAD_DIR",
            System.getProperty("java.io.tmpdir")
    );

    @Transactional(readOnly = true)
    @Override
    public List<component> componentByPage(String search, Integer pageBegin, Integer pageSize) {
        return mapper.componentByPage(search, pageBegin, pageSize);
    }

    @Transactional(readOnly = true)
    @Override
    public Integer componentCount(String search) {
        return mapper.componentCount(search);
    }

    @Transactional(readOnly = false)
    @Override
    public Integer insertComponent(component component) {
        return mapper.insertComponent(component);
    }

    @Transactional(readOnly = false)
    @Override
    public Integer updateComponent(component component) {
        return mapper.updateComponent(component);
    }

    @Transactional(readOnly = false)
    @Override
    public void deleteComponent(Integer id) { mapper.deleteComponent(id); }

    @Override
    public void componentUpload(MultipartFile componentFile, String folder) throws IOException {
        String fileName = componentFile.getOriginalFilename();
        String filePath = dirPath + "/" + folder + "/" + fileName;
        File dirFile = new File(filePath);
        if (!dirFile.exists()) {
            dirFile.mkdirs();
        }
        componentFile.transferTo(dirFile);
    }
}
