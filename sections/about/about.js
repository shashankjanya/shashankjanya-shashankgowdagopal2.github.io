export default {
  id: 'about',
  title: 'About Me',
  render(container) {
    container.innerHTML = `
      <div class="about-content">
        <div class="about-text">
          <p>
            I recently completed my Master's in Aerospace Engineering at the Technical University of Munich. Over the years, through various projects, I have discovered how I work best: I enjoy owning a project end to end, from the first idea through to the final result. I find being goal-oriented far more satisfying than being task-oriented, and I naturally gravitate toward taking full responsibility and accountability for my work. I have also found that dynamic environments and working under time pressure actually help me connect with a team and execute at a higher level.
          </p>
          <p>
            During my Bachelor's, I learned some of my most valuable lessons from projects that ultimately failed. In my Master's, I made entirely new mistakes and learned from those as well. I actively carry these lessons forward and apply them in my work, with a focus on continuous improvement and practical execution.
          </p>
          <p>
           Outside of engineering, I am a multi-instrumentalist. I often extend my interest in building systems into my free time, recreating cinematic music scores in a digital audio workstation and experimenting with AI agents to automate simple workflows.
          </p>
          
        </div>
        
        <div class="about-img-container">
          <div class="about-img-wrapper">
            <div class="about-img-fallback">
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" width="80" height="80">
                <circle cx="50" cy="35" r="15" stroke-width="2"/>
                <path d="M25 80c0-12 10-18 25-18s25 6 25 18" stroke-width="2"/>
                <circle cx="50" cy="50" r="45" stroke-width="1" stroke-dasharray="3 3"/>
              </svg>
              <span>Aerospace Engineer</span>
            </div>
            <img src="sections/about/pic.jpg" alt="Profile Picture" class="about-img" onerror="this.style.display='none'; this.previousElementSibling.style.display='flex';">
          </div>
        </div>
      </div>

      <div class="skills-sheet">
        <h3 class="subsection-title">Technical Expertise</h3>

        <div class="skills-row">
          <div class="skills-row-label">
            <svg class="skills-row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            <span>Languages</span>
          </div>
          <ul class="skills-row-items">
            <li>Python</li>
            <li>MATLAB</li>
          </ul>
        </div>

        <div class="skills-row">
          <div class="skills-row-label">
            <svg class="skills-row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
            <span>Tools &amp; Systems</span>
          </div>
          <ul class="skills-row-items">
            <li>Git / GitHub Version Control</li>
            <li>Simulink</li>
            <li>SolidWorks</li>
          </ul>
        </div>

        <div class="skills-row">
          <div class="skills-row-label">
            <svg class="skills-row-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>
            <span>Engineering Domains</span>
          </div>
          <ul class="skills-row-items">
            <li>Aircraft Conceptual Design</li>
            <li>Aircraft-Level Performance Analysis</li>
            <li>Piloting Fixed Wing &amp; Rotary Wing UAVs</li>
            <li>UAV Flight Log Analysis</li>
          </ul>
        </div>
      </div>
    `;
  }
};
