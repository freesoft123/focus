package com.focus.build.service.impl;

import com.focus.build.service.upLoadService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.UUID;

@Transactional(propagation = Propagation.REQUIRED, isolation = Isolation.DEFAULT)
@Service("upLoadService")
public class upLoadServiceImpl implements upLoadService {

    private String dirPath = System.getenv().getOrDefault(
            "FOCUS_UPLOAD_DIR",
            System.getProperty("java.io.tmpdir") + "/focus-upload"
    );

    @Override
    public String imgUpload(MultipartFile imgFile, String folderName) throws IOException {
        String fileName = imgFile.getOriginalFilename();
        String suffix = fileName.substring(fileName.lastIndexOf("."));//截取扩展名
        fileName = UUID.randomUUID() + suffix;
        String filePath = dirPath + "/" + folderName + "/" + fileName;
        File dirFile = new File(filePath);
        if (!dirFile.exists()) {
            dirFile.mkdirs();
        }
        imgFile.transferTo(dirFile);
        return "/upload" + "/" + folderName + "/" + fileName;
    }

    @Override
    public void imgRemove(String fileUrl) {
        String filePath = dirPath + fileUrl;
        new File(filePath).delete();
    }
}
