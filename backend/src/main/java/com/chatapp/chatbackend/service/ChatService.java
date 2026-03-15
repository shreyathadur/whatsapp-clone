package com.chatapp.chatbackend.service;

import com.chatapp.chatbackend.dto.MessageDTO;
import com.chatapp.chatbackend.entity.Message;
import com.chatapp.chatbackend.entity.User;
import com.chatapp.chatbackend.repository.MessageRepository;
import com.chatapp.chatbackend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public MessageDTO sendMessage(MessageDTO messageDTO) {
        User sender = userRepository.findById(messageDTO.getSenderId())
                .orElseThrow(() -> new RuntimeException("Sender not found"));
        User receiver = userRepository.findById(messageDTO.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        Message message = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .content(messageDTO.getContent())
                .build();

        Message savedMessage = messageRepository.save(message);
        MessageDTO responseDTO = mapToDTO(savedMessage);

        // Send real-time message to receiver
        messagingTemplate.convertAndSendToUser(
                receiver.getEmail(),
                "/topic/messages",
                responseDTO
        );
        
        // Also send back to sender for confirmation if they have multiple devices/tabs
        messagingTemplate.convertAndSendToUser(
                sender.getEmail(),
                "/topic/messages",
                responseDTO
        );

        return responseDTO;
    }

    public List<MessageDTO> getChatHistory(String email, Long otherUserId) {
        User user1 = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User user2 = userRepository.findById(otherUserId)
                .orElseThrow(() -> new RuntimeException("Other user not found"));

        return messageRepository.findChatHistory(user1, user2).stream()
                .filter(m -> !m.isDeleted())
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public void deleteMessage(Long messageId, String email) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        if (!message.getSender().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized delete");
        }

        message.setDeleted(true);
        messageRepository.save(message);
    }

    @Transactional
    public void clearChat(String email, Long otherUserId) {
        User user1 = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User user2 = userRepository.findById(otherUserId)
                .orElseThrow(() -> new RuntimeException("Other user not found"));

        List<Message> messages = messageRepository.findAllMessagesBetweenUsers(user1, user2);
        messages.forEach(m -> m.setDeleted(true));
        messageRepository.saveAll(messages);
    }

    private MessageDTO mapToDTO(Message message) {
        return MessageDTO.builder()
                .id(message.getId())
                .senderId(message.getSender().getId())
                .receiverId(message.getReceiver().getId())
                .content(message.getContent())
                .timestamp(message.getTimestamp())
                .deleted(message.isDeleted())
                .build();
    }
}
