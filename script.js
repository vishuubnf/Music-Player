class VideoPlayer {
    constructor() {
        this.video = document.getElementById('videoElement');
        this.playlist = [];
        this.currentTrackIndex = 0;
        this.isPlaying = false;
        
        this.initializeElements();
        this.setupEventListeners();
        this.loadSampleVideos();
    }

    initializeElements() {
        this.playBtn = document.getElementById('playBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.shuffleBtn = document.getElementById('shuffleBtn');
        this.repeatBtn = document.getElementById('repeatBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        this.progressSlider = document.getElementById('progressSlider');
        this.progressFill = document.getElementById('progressFill');
        this.currentTimeSpan = document.getElementById('currentTime');
        this.totalTimeSpan = document.getElementById('totalTime');
        this.videoTitle = document.getElementById('videoTitle');
        this.videoDescription = document.getElementById('videoDescription');
        this.playlistContainer = document.getElementById('playlist');
        this.addVideoBtn = document.getElementById('addVideoBtn');
        this.fileInput = document.getElementById('fileInput');
        this.themeToggle = document.querySelector('.theme-toggle');
        this.fullscreenBtn = document.getElementById('fullscreenBtn');
        this.qualityBtn = document.getElementById('qualityBtn');
        this.subtitleBtn = document.getElementById('subtitleBtn');
        this.playPauseOverlay = document.getElementById('playPauseOverlay');
    }

    setupEventListeners() {
        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.prevBtn.addEventListener('click', () => this.previousVideo());
        this.nextBtn.addEventListener('click', () => this.nextVideo());
        this.shuffleBtn.addEventListener('click', () => this.toggleShuffle());
        this.repeatBtn.addEventListener('click', () => this.toggleRepeat());
        
        this.progressSlider.addEventListener('input', (e) => {
            const time = (e.target.value / 100) * this.video.duration;
            this.video.currentTime = time;
        });

        this.volumeSlider.addEventListener('input', (e) => {
            this.video.volume = e.target.value / 100;
        });

        this.video.addEventListener('timeupdate', () => this.updateProgress());
        this.video.addEventListener('ended', () => this.handleVideoEnd());
        this.video.addEventListener('loadedmetadata', () => this.updateTotalTime());
        this.video.addEventListener('play', () => this.updatePlayButton());
        this.video.addEventListener('pause', () => this.updatePlayButton());

        this.addVideoBtn.addEventListener('click', () => this.fileInput.click());
        this.fileInput.addEventListener('change', (e) => this.handleFileUpload(e));
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        this.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        this.qualityBtn.addEventListener('click', () => this.toggleQuality());
        this.subtitleBtn.addEventListener('click', () => this.toggleSubtitles());
        this.playPauseOverlay.addEventListener('click', () => this.togglePlay());

        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    loadSampleVideos() {
        const sampleVideos = [
            {
                title: "Sample Video 1",
                description: "A sample video for demonstration",
                duration: "3:45",
                url: "#",
                thumbnail: "https://via.placeholder.com/400x225/6366f1/ffffff?text=Video+1"
            },
            {
                title: "Sample Video 2", 
                description: "Another sample video",
                duration: "4:20",
                url: "#",
                thumbnail: "https://via.placeholder.com/400x225/764ba2/ffffff?text=Video+2"
            },
            {
                title: "Sample Video 3",
                description: "Third sample video", 
                duration: "3:15",
                url: "#",
                thumbnail: "https://via.placeholder.com/400x225/667eea/ffffff?text=Video+3"
            }
        ];

        this.playlist = sampleVideos;
        this.renderPlaylist();
    }

    togglePlay() {
        if (this.playlist.length === 0) return;

        if (this.video.paused) {
            this.play();
        } else {
            this.pause();
        }
    }

    play() {
        if (this.playlist.length === 0) return;

        const currentVideo = this.playlist[this.currentTrackIndex];
        
        // For demo purposes, we'll just simulate playing
        // In a real app, you'd set the video source
        // this.video.src = currentVideo.url;
        
        this.isPlaying = true;
        this.updatePlayButton();
        this.updateVideoInfo(currentVideo);
        this.highlightCurrentVideo();
        
        // Simulate video progress for demo
        this.startProgressSimulation();
    }

    pause() {
        this.isPlaying = false;
        this.updatePlayButton();
        this.stopProgressSimulation();
    }

    updatePlayButton() {
        const icon = this.playBtn.querySelector('i');
        const overlayIcon = this.playPauseOverlay.querySelector('i');
        
        if (this.video.paused) {
            icon.className = 'fas fa-play';
            overlayIcon.className = 'fas fa-play';
        } else {
            icon.className = 'fas fa-pause';
            overlayIcon.className = 'fas fa-pause';
        }
    }

    updateVideoInfo(video) {
        this.videoTitle.textContent = video.title;
        this.videoDescription.textContent = video.description;
    }

    previousVideo() {
        if (this.playlist.length === 0) return;

        this.currentTrackIndex--;
        if (this.currentTrackIndex < 0) {
            this.currentTrackIndex = this.playlist.length - 1;
        }
        
        this.loadVideo(this.currentTrackIndex);
    }

    nextVideo() {
        if (this.playlist.length === 0) return;

        this.currentTrackIndex++;
        if (this.currentTrackIndex >= this.playlist.length) {
            this.currentTrackIndex = 0;
        }
        
        this.loadVideo(this.currentTrackIndex);
    }

    loadVideo(index) {
        this.currentTrackIndex = index;
        const video = this.playlist[index];
        
        this.updateVideoInfo(video);
        this.highlightCurrentVideo();
        
        if (this.isPlaying) {
            // In a real app, you'd load the new video file
            // this.video.src = video.url;
            // this.video.play();
        }
    }

    toggleShuffle() {
        this.shuffleBtn.classList.toggle('active');
    }

    toggleRepeat() {
        const icon = this.repeatBtn.querySelector('i');
        if (icon.className.includes('fa-redo')) {
            icon.className = 'fas fa-redo-alt';
        } else if (icon.className.includes('fa-redo-alt')) {
            icon.className = 'fas fa-redo-all';
        } else {
            icon.className = 'fas fa-redo';
        }
    }

    handleVideoEnd() {
        this.nextVideo();
    }

    updateProgress() {
        if (this.video.duration) {
            const progress = (this.video.currentTime / this.video.duration) * 100;
            this.progressFill.style.width = progress + '%';
            this.progressSlider.value = progress;
            this.currentTimeSpan.textContent = this.formatTime(this.video.currentTime);
        }
    }

    updateTotalTime() {
        this.totalTimeSpan.textContent = this.formatTime(this.video.duration);
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    handleFileUpload(event) {
        const files = event.target.files;
        
        for (let file of files) {
            if (file.type.startsWith('video/')) {
                const video = {
                    title: file.name.replace(/\.[^/.]+$/, ""),
                    description: "Uploaded video",
                    duration: "0:00",
                    url: URL.createObjectURL(file),
                    thumbnail: "https://via.placeholder.com/400x225/6366f1/ffffff?text=Uploaded"
                };
                
                this.playlist.push(video);
            }
        }
        
        this.renderPlaylist();
        event.target.value = '';
    }

    renderPlaylist() {
        this.playlistContainer.innerHTML = '';
        
        this.playlist.forEach((video, index) => {
            const item = document.createElement('div');
            item.className = 'playlist-item';
            if (index === this.currentTrackIndex) {
                item.classList.add('active');
            }
            
            item.innerHTML = `
                <div class="playlist-item-info">
                    <div class="playlist-item-title">${video.title}</div>
                    <div class="playlist-item-artist">${video.description}</div>
                </div>
                <div class="playlist-item-duration">${video.duration}</div>
            `;
            
            item.addEventListener('click', () => {
                this.currentTrackIndex = index;
                this.loadVideo(index);
            });
            
            this.playlistContainer.appendChild(item);
        });
    }

    highlightCurrentVideo() {
        const items = this.playlistContainer.querySelectorAll('.playlist-item');
        items.forEach((item, index) => {
            item.classList.toggle('active', index === this.currentTrackIndex);
        });
    }

    toggleTheme() {
        document.body.classList.toggle('dark');
        const icon = this.themeToggle.querySelector('i');
        if (document.body.classList.contains('dark')) {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.video.requestFullscreen().catch(err => {
                console.log('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }

    toggleQuality() {
        // Placeholder for quality selection
        console.log('Quality toggle clicked');
    }

    toggleSubtitles() {
        // Placeholder for subtitle toggle
        console.log('Subtitles toggle clicked');
    }

    handleKeyboard(event) {
        switch (event.code) {
            case 'Space':
                event.preventDefault();
                this.togglePlay();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                this.previousVideo();
                break;
            case 'ArrowRight':
                event.preventDefault();
                this.nextVideo();
                break;
            case 'KeyF':
                event.preventDefault();
                this.toggleFullscreen();
                break;
        }
    }

    startProgressSimulation() {
        this.progressInterval = setInterval(() => {
            if (this.isPlaying) {
                const currentVideo = this.playlist[this.currentTrackIndex];
                const duration = this.parseDuration(currentVideo.duration);
                
                if (!this.simulatedTime) {
                    this.simulatedTime = 0;
                }
                
                this.simulatedTime += 0.1;
                this.currentTimeSpan.textContent = this.formatTime(this.simulatedTime);
                
                const progress = (this.simulatedTime / duration) * 100;
                this.progressFill.style.width = progress + '%';
                this.progressSlider.value = progress;
                
                if (this.simulatedTime >= duration) {
                    this.handleVideoEnd();
                    this.simulatedTime = 0;
                }
            }
        }, 100);
    }

    stopProgressSimulation() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }
    }

    parseDuration(durationString) {
        const parts = durationString.split(':');
        return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new VideoPlayer();
}); 