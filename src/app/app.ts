import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  name = 'Elamaran Mahendran';
  role = 'Java Developer';

  email = 'elamaranbe012@gmail.com';
  phone = '+91 63832 50031';
  location = 'Tamil Nadu, India';

  profileImage = 'assets/images/profile.jpg';

  skills = [
    'Java',
    'Servlet',
    'JDBC',
    'Angular',
    'HTML',
    'CSS',
    'JavaScript',
    'MySQL',
    'Python',
    'Flask',
    "Django",
    'FastAPI',
    'GitHub'
  ];

  projects = [
    {
      title: 'User Management System',
      description: 'Created CRUD application using Java Servlet, JDBC, MySQL and frontend UI.'
    },
    {
      title: 'Angular Resume App',
      description: 'Created responsive resume template using Angular, HTML and CSS.'
    },
    {
      title: 'Bank Database System',
      description: 'Created SQL tables for bank customer, deposit and withdrawal details.'
    }
  ];

  education = [
    {
      degree: 'Bachelor Degree',
      college: 'SBM College of Engineering and Technology',
      year: '2025'
    },
    {
      degree: 'HSC',
      college: 'Landis higher secondary school',
      year: '2021'
    },
    {
      degree: 'SSLC',
      college: 'Landis higher secondary school',
      year: '2019'
    }
  ];
}