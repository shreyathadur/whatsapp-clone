package com.chatapp.chatbackend.controller;

import com.chatapp.chatbackend.dto.MessageDTO;
import com.chatapp.chatbackend.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @MessageMapping("/send")
    public void processMessage(@Payload MessageDTO messageDTO) {
        chatService.sendMessage(messageDTO);
    }

    @GetMapping("/history/{otherUserId}")
    public ResponseEntity<List<MessageDTO>> getChatHistory(@PathVariable Long otherUserId, Authentication authentication) {
        return ResponseEntity.ok(chatService.getChatHistory(authentication.getName(), otherUserId));
    }

    @DeleteMapping("/message/{messageId}")
    public ResponseEntity<Void> deleteMessage(@PathVariable Long messageId, Authentication authentication) {
        chatService.deleteMessage(messageId, authentication.getName());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/clear/{otherUserId}")
    public ResponseEntity<Void> clearChat(@PathVariable Long otherUserId, Authentication authentication) {
        chatService.clearChat(authentication.getName(), otherUserId);
        return ResponseEntity.noContent().build();
    }
}
