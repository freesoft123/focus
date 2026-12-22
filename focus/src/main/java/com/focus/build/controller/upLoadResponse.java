package com.focus.build.controller;

import com.focus.build.service.upLoadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@Controller
public class upLoadResponse {

    @Autowired
    @Qualifier("upLoadService")
    private upLoadService uploadService;

    @PostMapping(value = "/upload")
    @ResponseBody
    public Object upload(@RequestParam("file") MultipartFile imgFile,@RequestParam("folder") String folder) throws IOException {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (!imgFile.isEmpty()) {
            String path = uploadService.imgUpload(imgFile,folder);
            resultMsg.put("link", path);
        } else {
            String path = "nofile";
            resultMsg.put("link", path);
        }
        return resultMsg;
    }
}
