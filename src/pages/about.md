---
layout: base.njk
title: About Us
description: Learn more about our directory and mission
permalink: /about/index.html
---

<section class="page-header">
  <div class="container">
    <h1>About {{ config.siteName }}</h1>
  </div>
</section>

<section class="content-section">
  <div class="container">
    <div class="content-wrapper">
      <h2>Our Mission</h2>
      <p>We're dedicated to connecting people with trusted {{ config.servicePlural }} in their local area. Our comprehensive directory makes it easy to find, compare, and contact qualified professionals.</p>
      
      <h2>What We Do</h2>
      <p>{{ config.siteName }} provides a searchable directory of {{ config.servicePlural }} across the United States. We verify listings, maintain up-to-date information, and make it simple for you to find the right service provider for your needs.</p>
      
      <h2>For Business Owners</h2>
      <p>If you're a {{ config.serviceName }} provider, we offer opportunities to:</p>
      <ul>
        <li>Claim and manage your listing</li>
        <li>Get featured placement for increased visibility</li>
        <li>Connect with potential customers in your area</li>
        <li>Keep your business information accurate and current</li>
      </ul>
      
      <p><a href="{{ '/get-featured/' | url }}" class="btn btn-primary">Get Featured Today</a></p>
      
      <h2>Contact Us</h2>
      <p>Have questions or feedback? We'd love to hear from you.</p>
      <p>Email: <a href="mailto:{{ config.contactEmail }}">{{ config.contactEmail }}</a></p>
      
      {% if config.isDemo %}
      <div class="notice-box">
        <h3>Demo Site Notice</h3>
        <p>This is a demonstration site showing the directory template capabilities. All listings are fictional examples for demonstration purposes only.</p>
      </div>
      {% endif %}
    </div>
  </div>
</section>
