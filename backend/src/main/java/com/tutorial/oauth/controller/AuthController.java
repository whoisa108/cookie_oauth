package com.tutorial.oauth.controller;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@AuthenticationPrincipal OAuth2User user) {
        if (user == null) {
            // 沒有登入或 Session 已過期
            return ResponseEntity.status(401).body("Not authenticated");
        }
        // 返回 Discord 提供的使用者資訊 (包含 id, username 等)
        System.out.println(user);
        return ResponseEntity.ok(user.getAttributes());
    }
}