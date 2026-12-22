package com.focus.build.service;

import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface upLoadService {

    String imgUpload(MultipartFile imgFile, String folderName) throws IOException;

    void imgRemove(String fileUrl);

}