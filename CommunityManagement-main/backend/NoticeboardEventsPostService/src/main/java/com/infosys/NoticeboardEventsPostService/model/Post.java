package com.infosys.NoticeboardEventsPostService.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Post {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long postId;
    @Column(length = 1000)
    private String content;
    private String title;
    private Long likeCount;
    private String postImage;
    private Long SocietyId;
}
