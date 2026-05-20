package com.infosys.NoticeboardEventsPostService.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Notice {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long noticeId;
    private String heading;
    @Column(length = 1000)
    private String content;
    private Date datePosted;
    private String noticeImage;
    private Long societyId;
}
