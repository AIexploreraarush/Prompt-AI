// Prompt AI website interactions. This file must be named exactly: script.js
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      menuButton.textContent = isOpen ? '✕' : '☰';
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuButton.textContent = '☰';
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
      });
    });
  }

  // The release page is a real destination even when no APK has been published yet.
  const downloadButton = document.getElementById('downloadButton');
  const downloadStatus = document.getElementById('downloadStatus');
  if (downloadButton) {
    downloadButton.href = 'https://github.com/AIexploreraarush/Prompt-AI/releases';
    downloadButton.addEventListener('click', () => {
      if (downloadStatus) {
        downloadStatus.textContent = 'Opening the Prompt AI GitHub Releases page. Choose the latest release and its APK asset.';
      }
    });
  }
});
