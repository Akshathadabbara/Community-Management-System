package com.infosys.complaintandrequestservice.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Complaint {
    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE)
    private Long complaintId;
    private Long residentId;
    private String flatNo;
    private String personName;
    private String title;
    @Column(length = 1000)
    private String description;
    private String status;
    private Long societyId;

}
