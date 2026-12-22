package com.focus.front.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.util.StringUtils;

import javax.servlet.http.HttpServletRequest;
import java.util.HashMap;
import java.util.Map;

/**
 * @author zcl
 * @version 1.0.0
 * @date 2024/08/03
 */

public class JwtUtil {
    private static String header = "token";
    private static String secret = System.getenv().getOrDefault(
            "JWT_SECRET",
            "dev-only-change-this-jwt-secret-key"
    );
    public static final String TOKEN_PREFIX = "Bearer ";
    /**
     * 创建令牌
     */
    public static String createToken(Integer userId, String userName) {
        Map<String, Object> claims = new HashMap<>();
        claims.put("userId", userId);
        claims.put("userName", userName);
        claims.put("expireTime", System.currentTimeMillis());
        return createJwt(claims);
    }

    /**
     * 生成令牌
     */
    public static String createJwt(Map<String, Object> claims) {
        String token = Jwts.builder()
                .setClaims(claims)
                .signWith(SignatureAlgorithm.HS512, secret).compact();
        return token;
    }

    /**
     * 从令牌中获取数据声明
     *
     * @param token 令牌
     * @return 数据声明
     */
    public static Claims parseToken(String token) {
        try {
            return Jwts.parser()
                    .setSigningKey(secret)
                    .parseClaimsJws(token.replace(TOKEN_PREFIX, ""))
                    .getBody();
        } catch (Exception e) {

        }
        return null;
    }

    /**
     * 获取请求token
     *
     * @param request
     * @return token
     */
    public static String getToken(HttpServletRequest request) {
        String token = request.getHeader(header);
        if (StringUtils.hasText(token) && token.startsWith(TOKEN_PREFIX)) {
            token = token.replace(TOKEN_PREFIX, "");
        }
        return token;
    }

    //刷新token把CLAIM_KEY_CREATED刷新了
    public static String refreshToken(String token){
        String refreshedToken;
        try {
            final Claims claims = parseToken(token);
            claims.put("expireTime", System.currentTimeMillis());
            refreshedToken = createJwt(claims);
        } catch (Exception e) {
            refreshedToken = null;
        }
        return refreshedToken;
    }
}
