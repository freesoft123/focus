package com.focus.media.controller;


import com.focus.mybatis.pojo.media;
import com.focus.mybatis.service.mediaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class mediaResponse {
    @Autowired
    @Qualifier("mediaService")
    private mediaService mediaService;

    @RequestMapping(value = "/media/list")
    @ResponseBody
    public Object findMediaByPage(@RequestParam String type, @RequestParam String search, @RequestParam Integer current, @RequestParam Integer size) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        Integer total = mediaService.mediaCount(type,search);
        resultMsg.put("total", total);
        List<media> mediaList = mediaService.mediaByPage(type,search,(current-1)*size,size);
        resultMsg.put("records", mediaList);
        return resultMsg;
    }

    @PostMapping(value = "/addmedia")
    @ResponseBody
    public Object addMedia(@RequestParam("file") MultipartFile mediaFile, @RequestParam("folder") String folder) throws IOException {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if (!mediaFile.isEmpty()) {
            Integer id = 0;
            String fileName = mediaFile.getOriginalFilename();
            String name = fileName.substring(0, fileName.lastIndexOf("."));//截取媒体名称
            String type = mediaFile.getContentType();
            String size;
            long fileSize = mediaFile.getSize();
            if ( fileSize < 1024) {
                size = fileSize + "bytes";
            } else if ( fileSize/1024 < 1024) {
                size = fileSize/1024 + "KB";
            } else {
                size = fileSize/1024/1024 + "MB";
            }
            String path = '/' + folder+ '/' + fileName;
            Date uploadTime = new Date();
            media media = new media(id, name, type, size, path, uploadTime);
            mediaService.insertMedia(media);
            mediaService.mediaUpload(mediaFile,folder);
            resultMsg.put("result", "OK");
        } else {
            resultMsg.put("result", "failure");
        }
        return resultMsg;
    }

    @RequestMapping(value = "/media/delete")
    @ResponseBody
    public void deleteMedia(@RequestParam Integer ID)  throws Exception {
        mediaService.deleteMedia(ID);
    }
}
