<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>K-Pop Line Distribution & Sync Lyrics Studio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Titan+One&family=Fugaz+One&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
    
    <style>
        :root {
            --bg-dark: #07080a;
            --neon-green: #bef92a;
            --song-title-color: #bef92a;
            --panel-border-color: #bef92a;
            --chat-bg: #ffffff;
            --chat-text: #1a1a1a;
            --chat-card-bg: #f5f6f8;
            --border-color: #2a2e37;
        }

        body {
            background-color: var(--bg-dark);
            color: #fff;
            font-family: 'Inter', sans-serif;
            margin: 0;
            padding: 10px;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            box-sizing: border-box;
        }

        /* --- واجهة التحكم والإعدادات --- */
        #setupView {
            width: 100%;
            max-width: 500px;
            background: #111319;
            padding: 25px;
            border-radius: 16px;
            border: 2px solid var(--neon-green);
            box-shadow: 0 0 20px rgba(190, 249, 42, 0.2);
        }

        .setup-title {
            color: var(--neon-green);
            font-family: 'Titan One', cursive;
            text-align: center;
            margin-top: 0;
            margin-bottom: 20px;
            font-size: 1.4rem;
        }

        .input-group { margin-bottom: 15px; }
        .input-group label { font-size: 0.75rem; color: #8d9198; display: block; margin-bottom: 5px; font-weight: bold; }
        .input-group input[type="text"] {
            width: 100%; padding: 10px; background: rgba(255,255,255,0.05);
            border: 1px solid var(--border-color); border-radius: 6px; color: #fff; box-sizing: border-box; outline: none;
        }

        .upload-title-box {
            border: 2px dashed var(--neon-green);
            padding: 15px;
            text-align: center;
            border-radius: 8px;
            cursor: pointer;
            background: rgba(190, 249, 42, 0.05);
            font-size: 0.85rem;
            color: var(--neon-green);
            font-weight: bold;
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
        }

        .color-setting-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(255,255,255,0.03);
            padding: 8px 12px;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            margin-bottom: 12px;
        }

        .color-setting-row label {
            font-size: 0.75rem;
            color: #8d9198;
            font-weight: bold;
        }

        .style-color-picker {
            border: none;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            background: none;
            padding: 0;
        }
        .style-color-picker::-webkit-color-swatch-wrapper { padding: 0; }
        .style-color-picker::-webkit-color-swatch { border: 2px solid #fff; border-radius: 50%; }

        .members-setup-list { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; max-height: 250px; overflow-y: auto; }
        .member-card { 
            display: flex; 
            flex-direction: column; 
            gap: 8px; 
            background: rgba(0,0,0,0.4); 
            padding: 10px; 
            border-radius: 8px; 
            border: 1px solid var(--border-color); 
        }

        .member-card-header {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .member-avatar-btn { 
            width: 42px; height: 42px; border-radius: 50%; border: 2px dashed var(--neon-green); 
            display: flex; justify-content: center; align-items: center; cursor: pointer; 
            background-size: cover; background-position: center; flex-shrink: 0; font-size: 1.2rem;
        }
        
        .member-name-input { background: none; border: none; border-bottom: 1px solid #444; color: #fff; padding: 4px; flex-grow: 1; outline: none; font-weight: bold; }
        
        .member-color-picker {
            border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; background: none; padding: 0;
        }
        .member-color-picker::-webkit-color-swatch-wrapper { padding: 0; }
        .member-color-picker::-webkit-color-swatch { border: 2px solid #fff; border-radius: 50%; }

        .btn-del { background: none; border: 1px solid #ff3b3b; color: #ff3b3b; border-radius: 4px; width: 28px; height: 28px; cursor: pointer; font-weight: bold; }

        .launch-btn { width: 100%; background: var(--neon-green); color: #000; font-family: 'Titan One', cursive; padding: 14px; border: none; border-radius: 8px; cursor: pointer; font-size: 1.1rem; letter-spacing: 1px; }

        /* --- الشاشة الرئيسية --- */
        #layoutView {
            display: none;
            width: 100%;
            max-width: 1100px;
            background: #000;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 10px 40px rgba(0,0,0,0.8);
            position: relative;
        }

        .app-split-container {
            display: flex;
            width: 100%;
            height: 580px;
        }

        .left-video-panel {
            width: 38%;
            background: #0a0b0e;
            border: 3px solid var(--panel-border-color);
            outline: 2px solid var(--panel-border-color);
            outline-offset: -5px;
            box-shadow: 0 0 15px var(--panel-border-color);
            box-sizing: border-box;
            padding: 15px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
            overflow: hidden;
        }

        .bg-video-element {
            position: absolute;
            top: 50%;
            left: 50%;
            min-width: 100%;
            min-height: 100%;
            width: auto;
            height: auto;
            transform: translate(-50%, -50%);
            object-fit: cover;
            z-index: 0;
        }

        .left-overlay {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0, 0, 0, 0.4);
            z-index: 1;
        }

        .left-content { position: relative; z-index: 2; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }

        .animated-logo-container {
            text-align: center;
            margin-top: 15px;
            height: 70px;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .animated-logo-img {
            max-height: 65px;
            max-width: 85%;
            object-fit: contain;
            animation: pulseGlow 1.5s infinite alternate ease-in-out;
        }

        @keyframes pulseGlow {
            0% { transform: scale(1); filter: drop-shadow(0 0 5px var(--neon-green)); }
            50% { transform: scale(1.08); filter: drop-shadow(0 0 15px var(--neon-green)); }
            100% { transform: scale(1); filter: drop-shadow(0 0 5px var(--neon-green)); }
        }

        .left-members-list { display: flex; flex-direction: column; gap: 15px; margin-bottom: 20px; }
        
        .left-member-row {
            display: flex; 
            align-items: center; 
            justify-content: space-between;
            cursor: pointer; 
            user-select: none;
            transition: all 0.25s ease;
            gap: 12px;
        }

        .left-avatar-wrapper {
            position: relative;
            width: 52px;
            height: 52px;
            flex-shrink: 0;
        }

        .left-avatar {
            width: 100%; height: 100%; border-radius: 50%;
            border: 2.5px solid var(--bar-color, var(--neon-green));
            background-size: cover; background-position: center;
            box-shadow: 0 0 12px var(--bar-color, var(--neon-green));
            box-sizing: border-box;
            display: flex; justify-content: center; align-items: center; font-size: 1.2rem;
            transition: all 0.2s;
        }

        .left-details { 
            flex-grow: 1; 
            display: flex;
            flex-direction: column;
            gap: 4px;
        }

        .left-name {
            font-family: 'Titan One', sans-serif;
            font-size: 1.15rem;
            color: var(--bar-color, var(--neon-green));
            -webkit-text-stroke: 1px #000;
            text-shadow: 2px 2px 0px #000;
            display: block;
            line-height: 1;
            transition: color 0.25s;
        }

        .progress-bar-bg { 
            width: 100%; 
            max-width: 130px;
            height: 10px; 
            background: rgba(0,0,0,0.6); 
            border-radius: 5px; 
            overflow: hidden; 
            border: 1px solid rgba(255,255,255,0.1);
        }
        
        .progress-bar-fill { 
            height: 100%; 
            width: 0%; 
            background: var(--bar-color, var(--neon-green)); 
            border-radius: 5px; 
            box-shadow: 0 0 8px var(--bar-color, var(--neon-green));
            transition: width 0.2s, background-color 0.25s; 
        }

        .left-score {
            font-family: 'Titan One', sans-serif;
            font-size: 1.35rem;
            color: var(--bar-color, var(--neon-green));
            -webkit-text-stroke: 1px #000;
            text-shadow: 2px 2px 0px #000;
            transition: color 0.25s;
            flex-shrink: 0;
            min-width: 45px;
            text-align: right;
        }

        .left-member-row.singing .left-avatar {
            box-shadow: 0 0 25px var(--bar-color, var(--neon-green)) !important;
            transform: scale(1.05);
        }

        .left-member-row.finished {
            opacity: 0.4;
            filter: grayscale(100%);
        }
        .left-member-row.finished .left-avatar {
            border-color: #555 !important;
            box-shadow: none !important;
        }
        .left-member-row.finished .left-name,
        .left-member-row.finished .left-score {
            color: #888 !important;
        }
        .left-member-row.finished .progress-bar-fill {
            background: #555 !important;
            box-shadow: none !important;
        }

        .right-chat-panel {
            width: 62%;
            background: var(--chat-bg);
            color: var(--chat-text);
            display: flex;
            flex-direction: column;
            position: relative;
            transition: background 0.3s ease, color 0.3s ease;
        }

        .edit-header-btn {
            position: absolute;
            top: 45px;
            right: 15px;
            background: rgba(150,150,150,0.2);
            color: inherit;
            border: none;
            padding: 5px 12px;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: bold;
            cursor: pointer;
            z-index: 10;
        }

        .chat-header-bar {
            padding: 10px 15px;
            background: inherit;
            display: flex;
            flex-direction: column;
            align-items: center;
            border-bottom: 1px solid rgba(150,150,150,0.2);
        }

        .chat-top-status {
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.8rem;
            font-weight: bold;
            color: inherit;
            margin-bottom: 8px;
        }

        .back-badge { background: rgba(150,150,150,0.2); padding: 2px 8px; border-radius: 12px; font-weight: bold; }

        .theme-buttons-group {
            display: flex;
            gap: 10px;
            margin: 5px 0 10px 0;
        }

        .theme-btn {
            background-color: #2a2e37;
            color: #fff;
            border: none;
            padding: 6px 16px;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            gap: 5px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .theme-btn.sun-btn { background-color: #ffea00; color: #000; }
        .theme-btn.moon-btn { background-color: #1a202c; color: #63b3ed; border: 1px solid #4a5568; }

        .chat-title-group { text-align: center; }
        .chat-group-name { font-weight: 700; font-size: 0.95rem; margin: 0; color: inherit; }
        .chat-group-sub { font-size: 0.7rem; color: #888; margin: 0; }

        .top-members-strip {
            display: flex;
            justify-content: center;
            gap: 12px;
            padding: 10px 0 5px 0;
            width: 100%;
        }

        .top-strip-avatar {
            width: 42px;
            height: 42px;
            border-radius: 50%;
            background-size: cover;
            background-position: center;
            border: 2px solid var(--bar-color, #ff2a6d);
            box-shadow: 0 0 10px var(--bar-color, #ff2a6d);
            display: flex; justify-content: center; align-items: center; font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.25s ease;
        }

        .top-strip-avatar.finished {
            border-color: #555555 !important;
            box-shadow: none !important;
            filter: grayscale(100%);
            opacity: 0.35;
        }

        .chat-body { 
            flex-grow: 1; 
            padding: 15px; 
            overflow-y: auto; 
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .pinned-message {
            background: var(--chat-card-bg); padding: 8px 12px; border-radius: 8px; font-size: 0.75rem; color: inherit;
            display: flex; align-items: center; gap: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); margin-bottom: 5px;
        }

        /* تنسيق رسالة المغادرة في الشات */
        .chat-left-msg {
            text-align: center;
            font-size: 0.78rem;
            font-weight: bold;
            color: #888;
            background: rgba(150, 150, 150, 0.1);
            padding: 6px 14px;
            border-radius: 12px;
            align-self: center;
            margin: 8px 0;
            animation: fadeIn 0.3s ease;
            width: fit-content;
        }
        .left-author-name {
            color: var(--bar-color, var(--neon-green));
            text-transform: uppercase;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .chat-input-bar {
            padding: 12px 15px;
            background: inherit;
            display: flex;
            align-items: center;
            gap: 12px;
            border-top: 1px solid rgba(150,150,150,0.2);
        }

        .chat-input-field {
            flex-grow: 1;
            background: var(--chat-card-bg);
            border: none;
            padding: 12px 18px;
            border-radius: 24px;
            font-size: 0.85rem;
            outline: none;
            color: inherit;
        }

        .input-icon-btn {
            background: none;
            border: none;
            cursor: pointer;
            padding: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            color: inherit;
            opacity: 0.75;
            transition: opacity 0.2s;
        }
        .input-icon-btn:hover { opacity: 1; }
        .input-icon-btn svg { width: 20px; height: 20px; fill: currentColor; }

        .bottom-control-bar {
            position: sticky;
            bottom: 0;
            left: 0;
            width: 100%;
            z-index: 100;
            background-color: #050505;
            border-top: 1px solid #1a1a1a;
            padding: 12px 15px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            box-sizing: border-box;
        }

        .members-control-group {
            display: flex;
            gap: 8px;
            flex-grow: 1;
            overflow-x: auto;
        }

        .member-ctrl-btn {
            background-color: #141518;
            color: #d1d5db;
            border: 1px solid #262930;
            padding: 10px 18px;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: bold;
            cursor: pointer;
            letter-spacing: 0.5px;
            transition: all 0.2s;
            text-transform: uppercase;
            white-space: nowrap;
            flex: 1;
            text-align: center;
        }

        .member-ctrl-btn:hover { background-color: #1e222a; color: #fff; }

        .member-ctrl-btn.active {
            background-color: #2a2e39;
            border-color: var(--neon-green);
            color: var(--neon-green);
            box-shadow: 0 0 10px rgba(190, 249, 42, 0.3);
        }

        .reset-ctrl-btn {
            background-color: rgba(255, 59, 59, 0.15);
            color: #ff3b3b;
            border: 1px solid #ff3b3b;
            padding: 10px 14px;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s;
            text-transform: uppercase;
            flex-shrink: 0;
        }
        .reset-ctrl-btn:hover {
            background-color: #ff3b3b;
            color: #fff;
            box-shadow: 0 0 10px rgba(255, 59, 59, 0.4);
        }

        .media-ctrl-group { display: flex; gap: 8px; flex-shrink: 0; }

        .media-btn {
            background-color: #141518;
            color: var(--neon-green);
            border: 1px solid #262930;
            padding: 10px 14px;
            border-radius: 8px;
            font-size: 0.75rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s;
        }

        .media-btn:hover { background-color: var(--neon-green); color: #000; }
    </style>
</head>
<body>

<div id="setupView">
    <h1 class="setup-title">LINE DISTRIBUTION SETUP</h1>
    
    <div class="input-group">
        <label>TITLE LOGO / ANIMATED IMAGE</label>
        <div class="upload-title-box" id="logoUploadBox">
            📁 اضغط هنا لرفع صورة العنوان المتحركة
            <input type="file" id="logoImgInput" accept="image/*" style="display:none;">
        </div>
    </div>

    <div class="color-setting-row">
        <label>PANEL BORDER COLOR</label>
        <input type="color" id="panelBorderColorPicker" class="style-color-picker" value="#bef92a">
    </div>

    <div class="input-group">
        <label>GROUP NAME (CHAT TITLE)</label>
        <input type="text" id="groupNameInput" value="ive_official">
    </div>

    <div class="input-group">
        <label>PINNED MESSAGE TEXT</label>
        <input type="text" id="pinnedMsgInput" value="/Play; Music : Fashion by IVE">
    </div>

    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <label style="color:#8d9198; font-size:0.75rem; font-weight:bold;">MEMBERS & IMAGES</label>
        <button type="button" id="addMemberBtn" style="background:none; border:1px solid var(--neon-green); color:var(--neon-green); padding:3px 10px; border-radius:4px; cursor:pointer; font-size:0.75rem;">+ Add Member</button>
    </div>

    <div class="members-setup-list" id="membersSetupList"></div>

    <button class="launch-btn" id="launchBtn">LAUNCH DISPLAY 🚀</button>
</div>

<div id="layoutView">
    <div class="app-split-container">
        <div class="left-video-panel" id="leftPanel">
            <video class="bg-video-element" id="bgVideo" autoplay loop playsinline></video>
            <div class="left-overlay"></div>
            <div class="left-content">
                <div class="animated-logo-container">
                    <img id="displayLogoImg" class="animated-logo-img" src="" alt="Logo" style="display:none;">
                </div>
                <div class="left-members-list" id="leftMembersList"></div>
            </div>
        </div>

        <div class="right-chat-panel" id="rightChatPanel">
            <button class="edit-header-btn" id="editBtn">Edit 🛠️</button>

            <div class="chat-header-bar">
                <div class="chat-top-status">
                    <span class="back-badge">&lt; 99+</span>
                    <span>8:10 PM</span>
                </div>
                
                <div class="theme-buttons-group">
                    <button class="theme-btn sun-btn" id="sunBtn">☀️ Sun</button>
                    <button class="theme-btn moon-btn" id="moonBtn">🌙 Moon</button>
                </div>

                <div class="chat-title-group">
                    <h3 class="chat-group-name" id="displayGroupName">ive_official</h3>
                    <p class="chat-group-sub" id="displayMembersSub">Gauel, Yujin, Rei, Wonyoung, Liz, Leeseo</p>
                </div>

                <div class="top-members-strip" id="topMembersStrip"></div>
            </div>

            <div class="chat-body" id="chatBody">
                <div class="pinned-message">
                    <span>📌</span>
                    <div>
                        <strong>Pinned Message</strong><br>
                        <span id="displayPinnedText" style="color:#888;">/Play; Music : Fashion by IVE</span>
                    </div>
                </div>
            </div>

            <div class="chat-input-bar">
                <button class="input-icon-btn" title="مرفق">
                    <svg viewBox="0 0 24 24"><path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.1.9 2 2 2s2-.9 2-2V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z"/></svg>
                </button>
                <button class="input-icon-btn" title="إيموجي">
                    <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>
                </button>
                
                <input type="text" class="chat-input-field" placeholder="Express how you feel" readonly>
                
                <button class="input-icon-btn" title="إرسال">
                    <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
                </button>
            </div>
        </div>

    </div>

    <div class="bottom-control-bar">
        <div class="members-control-group" id="bottomMembersBar"></div>
        
        <button class="reset-ctrl-btn" id="resetBtn" title="تصفير العدادات والوقت">🔄 Reset</button>

        <div class="media-ctrl-group">
            <button class="media-btn" id="muteToggleBtn" title="كتم/إلغاء كتم الصوت">🔊 Mute</button>
            <button class="media-btn" onclick="document.getElementById('mp3Input').click()">🎵 MP3</button>
            <button class="media-btn" onclick="document.getElementById('mp4Input').click()">🎬 MP4</button>
            
            <input type="file" id="mp3Input" accept="audio/*" style="display:none;">
            <input type="file" id="mp4Input" accept="video/*" style="display:none;">
        </div>
    </div>
</div>

<audio id="bgAudio"></audio>

<script>
    const setupView = document.getElementById('setupView');
    const layoutView = document.getElementById('layoutView');
    const membersSetupList = document.getElementById('membersSetupList');
    const addMemberBtn = document.getElementById('addMemberBtn');
    const launchBtn = document.getElementById('launchBtn');
    const editBtn = document.getElementById('editBtn');
    const resetBtn = document.getElementById('resetBtn');

    const logoUploadBox = document.getElementById('logoUploadBox');
    const logoImgInput = document.getElementById('logoImgInput');
    const displayLogoImg = document.getElementById('displayLogoImg');

    const bgVideo = document.getElementById('bgVideo');
    const bgAudio = document.getElementById('bgAudio');
    const mp4Input = document.getElementById('mp4Input');
    const mp3Input = document.getElementById('mp3Input');
    const muteToggleBtn = document.getElementById('muteToggleBtn');

    const sunBtn = document.getElementById('sunBtn');
    const moonBtn = document.getElementById('moonBtn');
    const rightChatPanel = document.getElementById('rightChatPanel');
    const panelBorderColorPicker = document.getElementById('panelBorderColorPicker');

    let membersData = [];
    let mainTimer = null;
    let customLogoSrc = '';

    logoUploadBox.addEventListener('click', () => logoImgInput.click());
    logoImgInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (evt) => {
                customLogoSrc = evt.target.result;
                logoUploadBox.style.backgroundImage = `url("${customLogoSrc}")`;
                logoUploadBox.textContent = '';
            };
            reader.readAsDataURL(file);
        }
    });

    sunBtn.addEventListener('click', () => {
        rightChatPanel.style.setProperty('--chat-bg', '#ffffff');
        rightChatPanel.style.setProperty('--chat-text', '#1a1a1a');
        rightChatPanel.style.setProperty('--chat-card-bg', '#f5f6f8');
    });

    moonBtn.addEventListener('click', () => {
        rightChatPanel.style.setProperty('--chat-bg', '#000000');
        rightChatPanel.style.setProperty('--chat-text', '#ffffff');
        rightChatPanel.style.setProperty('--chat-card-bg', '#121212');
    });

    mp4Input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            bgVideo.src = URL.createObjectURL(file);
            bgVideo.muted = false;
            bgVideo.play().catch(err => console.log("Autoplay blocked:", err));
            muteToggleBtn.textContent = "🔊 Mute";
        }
    });

    muteToggleBtn.addEventListener('click', () => {
        bgVideo.muted = !bgVideo.muted;
        muteToggleBtn.textContent = bgVideo.muted ? "🔇 Unmute" : "🔊 Mute";
    });

    mp3Input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            bgAudio.src = URL.createObjectURL(file);
            bgAudio.play();
        }
    });

    function createMemberCard(name = '', color = '#bef92a', savedRawImage = '') {
        const card = document.createElement('div');
        card.className = 'member-card';
        card.innerHTML = `
            <div class="member-card-header">
                <div class="member-avatar-btn" title="اضغط لتغيير الصورة">${savedRawImage ? '' : '⭐'}<input type="file" accept="image/*" style="display:none;"></div>
                <input type="text" class="member-name-input" placeholder="اسم العضو" value="${name}">
                <input type="color" class="member-color-picker" value="${color}" title="اختر لون العضو">
                <button class="btn-del">X</button>
            </div>
        `;

        const avatarBtn = card.querySelector('.member-avatar-btn');
        const fileInput = card.querySelector('input[type="file"]');
        
        if (savedRawImage) {
            avatarBtn.style.backgroundImage = `url("${savedRawImage}")`;
            avatarBtn.textContent = '';
        }

        avatarBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (evt) => {
                    avatarBtn.style.backgroundImage = `url("${evt.target.result}")`;
                    avatarBtn.textContent = '';
                };
                reader.readAsDataURL(file);
            }
        });

        card.querySelector('.btn-del').addEventListener('click', () => card.remove());
        membersSetupList.appendChild(card);
    }

    function initDefaultMembers() {
        createMemberCard('GISELLE', '#bef92a');
        createMemberCard('KARINA', '#ff2a6d');
        createMemberCard('WINTER', '#00e5ff');
        createMemberCard('NINGNING', '#ffea00');
    }
    initDefaultMembers();

    addMemberBtn.addEventListener('click', () => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        createMemberCard('', randomColor);
    });

    launchBtn.addEventListener('click', () => {
        collectAndSaveData();

        setupView.style.display = 'none';
        layoutView.style.display = 'block';

        startGlobalTimer();
        renderLayout();
    });

    function collectAndSaveData() {
        const cards = membersSetupList.querySelectorAll('.member-card');
        const newMembersData = [];
        
        cards.forEach((card, index) => {
            const name = card.querySelector('.member-name-input').value.trim() || `MEMBER ${index+1}`;
            const color = card.querySelector('.member-color-picker').value;
            const avatarBtn = card.querySelector('.member-avatar-btn');
            const bgStyle = avatarBtn.style.backgroundImage;
            
            let cleanImg = '';
            if (bgStyle && bgStyle !== 'none') {
                const match = bgStyle.match(/url\(["']?(.*?)["']?\)/);
                if (match && match[1]) {
                    cleanImg = match[1];
                }
            }

            const existing = membersData.find(m => m.id === index);

            newMembersData.push({
                id: index,
                name: name,
                color: color,
                bgImg: cleanImg,
                seconds: existing ? existing.seconds : 0.0,
                isSinging: existing ? existing.isSinging : false,
                isFinished: existing ? existing.isFinished : false
            });
        });

        membersData = newMembersData;

        document.documentElement.style.setProperty('--panel-border-color', panelBorderColorPicker.value);

        if (customLogoSrc) {
            displayLogoImg.src = customLogoSrc;
            displayLogoImg.style.display = 'block';
        } else {
            displayLogoImg.style.display = 'none';
        }

        document.getElementById('displayGroupName').textContent = document.getElementById('groupNameInput').value.trim() || 'ive_official';
        document.getElementById('displayMembersSub').textContent = membersData.map(m => m.name).join(', ');
        document.getElementById('displayPinnedText').textContent = document.getElementById('pinnedMsgInput').value.trim() || '';
    }

    editBtn.addEventListener('click', () => {
        stopGlobalTimer();
        
        membersSetupList.innerHTML = '';
        membersData.forEach(member => {
            createMemberCard(member.name, member.color, member.bgImg);
        });

        layoutView.style.display = 'none';
        setupView.style.display = 'block';
    });

    resetBtn.addEventListener('click', () => {
        membersData.forEach(member => {
            member.seconds = 0.0;
            member.isSinging = false;
            member.isFinished = false;
        });
        renderLayout();
    });

    function startGlobalTimer() {
        if (!mainTimer) {
            mainTimer = setInterval(() => {
                let hasActive = false;
                membersData.forEach(member => {
                    if (member.isSinging && !member.isFinished) {
                        member.seconds += 0.1;
                        hasActive = true;
                    }
                });
                if (hasActive) {
                    renderLayout();
                }
            }, 100);
        }
    }

    function stopGlobalTimer() {
        if (mainTimer) {
            clearInterval(mainTimer);
            mainTimer = null;
        }
    }

    function renderLayout() {
        const leftList = document.getElementById('leftMembersList');
        const topStrip = document.getElementById('topMembersStrip');
        const bottomBar = document.getElementById('bottomMembersBar');
        const chatBody = document.getElementById('chatBody');

        leftList.innerHTML = '';
        topStrip.innerHTML = '';
        bottomBar.innerHTML = '';

        // الاحتفاظ بالرسالة المثبتة في أعلى الشات
        chatBody.innerHTML = `
            <div class="pinned-message">
                <span>📌</span>
                <div>
                    <strong>Pinned Message</strong><br>
                    <span id="displayPinnedText" style="color:#888;">${document.getElementById('pinnedMsgInput').value}</span>
                </div>
            </div>
        `;

        // إضافـة رسائل المغادرة (Name has left the chat) للأعضاء الذين انتهوا
        membersData.forEach(member => {
            if (member.isFinished) {
                const leftMsg = document.createElement('div');
                leftMsg.className = 'chat-left-msg';
                leftMsg.style.setProperty('--bar-color', member.color);
                leftMsg.innerHTML = `<span class="left-author-name">${member.name}</span> has left the chat`;
                chatBody.appendChild(leftMsg);
            }
        });

        const sortedMembers = [...membersData].sort((a, b) => b.seconds - a.seconds);
        const maxSec = Math.max(...membersData.map(m => m.seconds), 1);

        sortedMembers.forEach((member) => {
            const row = document.createElement('div');
            row.className = `left-member-row ${member.isSinging ? 'singing' : ''} ${member.isFinished ? 'finished' : ''}`;
            row.style.setProperty('--bar-color', member.color);
            row.onclick = () => toggleSing(member.id);

            const widthPercent = (member.seconds / maxSec) * 100;

            row.innerHTML = `
                <div class="left-avatar-wrapper">
                    <div class="left-avatar" style="${member.bgImg ? 'background-image: url("' + member.bgImg + '");' : ''}">
                        ${member.bgImg ? '' : '⭐'}
                    </div>
                </div>
                <div class="left-details">
                    <span class="left-name">${member.name}</span>
                    <div class="progress-bar-bg">
                        <div class="progress-bar-fill" style="width: ${widthPercent}%;"></div>
                    </div>
                </div>
                <span class="left-score">${member.seconds.toFixed(1)}</span>
            `;
            leftList.appendChild(row);

            const topAvatar = document.createElement('div');
            topAvatar.className = `top-strip-avatar ${member.isFinished ? 'finished' : ''}`;
            topAvatar.style.setProperty('--bar-color', member.color);
            
            if (member.bgImg) {
                topAvatar.style.backgroundImage = `url("${member.bgImg}")`;
                topAvatar.textContent = '';
            } else {
                topAvatar.textContent = '⭐';
            }
            
            topAvatar.onclick = (e) => {
                e.stopPropagation();
                toggleFinished(member.id);
            };

            topStrip.appendChild(topAvatar);
        });

        membersData.forEach((member) => {
            const ctrlBtn = document.createElement('button');
            ctrlBtn.className = `member-ctrl-btn ${member.isSinging ? 'active' : ''}`;
            ctrlBtn.style.setProperty('--neon-green', member.color);
            ctrlBtn.textContent = member.name;
            ctrlBtn.onclick = () => toggleSing(member.id);
            bottomBar.appendChild(ctrlBtn);
        });
    }

    function toggleSing(id) {
        const target = membersData.find(m => m.id === id);
        if (target) {
            if (target.isFinished) {
                target.isFinished = false;
            }
            target.isSinging = !target.isSinging;
            renderLayout();
        }
    }

    function toggleFinished(id) {
        const target = membersData.find(m => m.id === id);
        if (target) {
            target.isFinished = !target.isFinished;
            if (target.isFinished) {
                target.isSinging = false;
            }
            renderLayout();
        }
    }
</script>

</body>
</html>

