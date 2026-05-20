package com.infosys.NoticeboardEventsPostService.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Event {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long eventId;
    private String eventName;
    private LocalDateTime eventDate;
    @Column(length = 1000)
    private String eventDetails;
    private String eventImage;
    private Long societyId;
}
