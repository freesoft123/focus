package com.focus.front.sms;


import com.aliyuncs.DefaultAcsClient;
import com.aliyuncs.IAcsClient;
import com.aliyuncs.dysmsapi.model.v20170525.SendSmsRequest;
import com.aliyuncs.dysmsapi.model.v20170525.SendSmsResponse;
import com.aliyuncs.exceptions.ClientException;
import com.aliyuncs.exceptions.ServerException;
import com.aliyuncs.profile.DefaultProfile;

/**
 * 短信发送工具类
 */
public class SMSUtils {
    // 阿里云账号AccessKey信息,相当于用户和密码
    private static final String ACCESS_KEY_ID = System.getenv().getOrDefault("ALIYUN_ACCESS_KEY_ID", "");
    private static final String ACCESS_KEY_SECRET = System.getenv().getOrDefault("ALIYUN_ACCESS_KEY_SECRET", "");
    // 短信API产品名称（短信产品名固定，无需修改）
    private static final String PRODUCT = "Dysmsapi";
    // 短信API产品域名（接口地址固定，无需修改）
    private static final String DOMAIN = "dysmsapi.aliyuncs.com";
    // 设置区域
    private static final String REGION_ID = "cn-beijing";

    /**
     * 发送短信
     * @param signName 签名
     * @param templateCode 模板
     * @param phoneNumbers 手机号
     * @param param 参数
     */
    public static void sendMessage(String signName, String templateCode,String phoneNumbers,String param) {


        DefaultProfile profile = DefaultProfile.getProfile(REGION_ID, ACCESS_KEY_ID, ACCESS_KEY_SECRET);
        DefaultProfile.addEndpoint(REGION_ID,PRODUCT,DOMAIN);

        IAcsClient client = new DefaultAcsClient(profile);

        SendSmsRequest request = new SendSmsRequest();

        //要发送给那个人的电话号码
        request.setPhoneNumbers(phoneNumbers);
        //我们在阿里云设置的签名
        request.setSignName(signName);
        //我们在阿里云设置的模板
        request.setTemplateCode(templateCode);
        //在设置模板的时候有一个占位符
        request.setTemplateParam("{\"code\":\""+param+"\"}");

        try {
            SendSmsResponse response = client.getAcsResponse(request);
            System.out.println("短信发送成功"+response);
        } catch (ServerException e) {
            e.printStackTrace();
        } catch (ClientException e) {
            e.printStackTrace();
            // 打印处理结果
            System.out.println("ErrCode:" + e.getErrCode());
            System.out.println("ErrMsg:" + e.getErrMsg());
            System.out.println("RequestId:" + e.getRequestId());
        }
    }

}
