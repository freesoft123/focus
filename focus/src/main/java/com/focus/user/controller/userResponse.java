package com.focus.user.controller;

import com.focus.mybatis.pojo.user;
import com.focus.mybatis.service.userService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class userResponse {
    @Autowired
    @Qualifier("userService")
    private userService userService;

    @RequestMapping(value = "/user/list")
    @ResponseBody
    public Object findUserByPage(@RequestParam String search, @RequestParam Integer current, @RequestParam Integer size) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        Integer total = userService.userCount(search);
        resultMsg.put("total", total);
        List<user> userList = userService.userByPage(search,(current-1)*size,size);
        userList.forEach(item -> {
            item.setPassword("******");
            item.setPhone(encryptMobileNumber(item.getPhone()));
        });
        resultMsg.put("records", userList);
        return resultMsg;
    }
    private String encryptMobileNumber(String mobileNumber) {
        if (mobileNumber == null) {
            return null;
        } else {
            return mobileNumber.substring(0, 6) + "****" + mobileNumber.substring(10);
        }
    }

    @RequestMapping(value = "/confirmPassword")
    @ResponseBody
    public Object confirmPassword(@RequestParam Integer id, @RequestParam String password) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        if(userService.confirmPassword(id, password)) {
            resultMsg.put("result", "OK");
        } else {
            resultMsg.put("result", "failure");
        }
        return resultMsg;
    }

    @RequestMapping(value = "/user/updateStatus")
    @ResponseBody
    public Object updateStatus(@RequestParam Integer id, @RequestParam Integer status) throws Exception {
        Map<String, Object> resultMsg = new HashMap<String, Object>();
        userService.updateStatus(id, status);
        resultMsg.put("result", "OK");
        return resultMsg;
    }

    @RequestMapping(value = "/user/delete")
    @ResponseBody
    public void deleteUser(@RequestParam Integer ID)  throws Exception {
        userService.deleteUser(ID);
    }
}
