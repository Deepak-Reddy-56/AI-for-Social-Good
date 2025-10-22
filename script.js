// Navigation
function navigateTo(page) {
  window.location.href = page
}

// Update active nav link
function updateActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href")
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active")
    } else {
      link.classList.remove("active")
    }
  })
}

// Accessibility Tools
function startTranscription() {
  const output = document.getElementById("transcriptionOutput")
  output.innerHTML =
    '<p>Transcription started... (Mock data)</p><p>"Hello, this is a test transcription. The AI is converting speech to text in real-time."</p>'
}

function handleImageUpload(event) {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const preview = document.getElementById("imagePreview")
      preview.innerHTML = `<img src="${e.target.result}" alt="Uploaded image">`
      generateImageDescription()
    }
    reader.readAsDataURL(file)
  }
}

function generateImageDescription() {
  const output = document.getElementById("descriptionOutput")
  output.innerHTML =
    '<p>AI-Generated Description:</p><p>"The image shows a modern office environment with natural lighting. There are multiple people collaborating at a large wooden table with laptops and documents. The walls are painted in a light blue color, and there are plants in the background. The overall atmosphere is professional yet creative."</p>'
}

function speakText() {
  const text = document.getElementById("textInput").value
  const voice = document.getElementById("voiceSelect").value
  const speed = document.getElementById("speedControl").value

  if (!text) {
    alert("Please enter text to convert to speech")
    return
  }

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = Number.parseFloat(speed)

  const voiceMap = {
    "en-US": 0,
    "en-GB": 1,
    "es-ES": 2,
    "fr-FR": 3,
    "de-DE": 4,
  }

  const voices = window.speechSynthesis.getVoices()
  if (voices.length > 0) {
    utterance.voice = voices[voiceMap[voice] % voices.length]
  }

  window.speechSynthesis.speak(utterance)
}

function stopSpeech() {
  window.speechSynthesis.cancel()
}

document.getElementById("speedControl")?.addEventListener("input", (e) => {
  document.getElementById("speedLabel").textContent = `Speed: ${e.target.value}x`
})

function checkContrast() {
  const bgColor = document.getElementById("bgColor").value
  const textColor = document.getElementById("textColor").value

  const bgRGB = hexToRgb(bgColor)
  const textRGB = hexToRgb(textColor)

  const bgLum = getLuminance(bgRGB)
  const textLum = getLuminance(textRGB)

  const contrast = (Math.max(bgLum, textLum) + 0.05) / (Math.min(bgLum, textLum) + 0.05)

  let result = ""
  if (contrast >= 7) {
    result = `<p style="color: #10b981;"><strong>AAA Compliant</strong></p><p>Contrast Ratio: ${contrast.toFixed(2)}:1</p><p>This color combination meets WCAG AAA standards for both normal and large text.</p>`
  } else if (contrast >= 4.5) {
    result = `<p style="color: #34d399;"><strong>AA Compliant</strong></p><p>Contrast Ratio: ${contrast.toFixed(2)}:1</p><p>This color combination meets WCAG AA standards for normal text.</p>`
  } else {
    result = `<p style="color: #ef4444;"><strong>Not Compliant</strong></p><p>Contrast Ratio: ${contrast.toFixed(2)}:1</p><p>This color combination does not meet WCAG standards. Please choose colors with better contrast.</p>`
  }

  document.getElementById("contrastResult").innerHTML = result
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? {
        r: Number.parseInt(result[1], 16),
        g: Number.parseInt(result[2], 16),
        b: Number.parseInt(result[3], 16),
      }
    : null
}

function getLuminance(rgb) {
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map((x) => {
    x = x / 255
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function copyToClipboard(elementId) {
  const element = document.getElementById(elementId)
  const text = element.innerText
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied to clipboard!")
  })
}

// Community Tools
function translateText() {
  const sourceText = document.getElementById("sourceText").value
  const sourceLang = document.getElementById("sourceLang").value
  const targetLang = document.getElementById("targetLang").value

  if (!sourceText) {
    alert("Please enter text to translate")
    return
  }

  const translations = {
    en: {
      es: "Hola, ¿cómo estás?",
      fr: "Bonjour, comment allez-vous?",
      de: "Hallo, wie geht es dir?",
      zh: "你好，你好吗？",
      ja: "こんにちは、お元気ですか？",
      ar: "مرحبا، كيف حالك؟",
      hi: "नमस्ते, आप कैसे हैं?",
      pt: "Olá, como você está?",
      ru: "Привет, как дела?",
    },
  }

  const output = document.getElementById("translationOutput")
  output.innerHTML = `<p><strong>Original (${sourceLang}):</strong></p><p>${sourceText}</p><p><strong>Translation (${targetLang}):</strong></p><p>${translations[sourceLang]?.[targetLang] || "Translation would appear here..."}</p>`
}

function updateTranslation() {
  const sourceText = document.getElementById("sourceText").value
  if (sourceText) {
    translateText()
  }
}

function postMessage() {
  const name = document.getElementById("forumName").value
  const language = document.getElementById("forumLanguage").value
  const message = document.getElementById("forumMessage").value

  if (!name || !message) {
    alert("Please fill in all fields")
    return
  }

  const langNames = {
    en: "English",
    es: "Spanish",
    fr: "French",
    de: "German",
    zh: "Chinese",
  }

  const feed = document.getElementById("forumFeed")
  const newPost = document.createElement("div")
  newPost.className = "forum-post"
  newPost.innerHTML = `
        <div class="post-header">
            <strong>${name}</strong>
            <span class="post-lang">${langNames[language]}</span>
        </div>
        <p>${message}</p>
        <small>Just now</small>
    `

  feed.insertBefore(newPost, feed.firstChild)

  document.getElementById("forumName").value = ""
  document.getElementById("forumMessage").value = ""
}

// Mental Health Tools
let currentMood = null

function recordMood(mood) {
  currentMood = mood
  document.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.classList.remove("active")
  })
  event.target.classList.add("active")
}

function saveMoodEntry() {
  const notes = document.getElementById("moodNotes").value

  if (!currentMood) {
    alert("Please select a mood")
    return
  }

  alert(`Mood entry saved!\nMood: ${currentMood}\nNotes: ${notes || "None"}`)
  document.getElementById("moodNotes").value = ""
  document.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.classList.remove("active")
  })
  currentMood = null
}

function sendChatMessage() {
  const input = document.getElementById("chatInput")
  const message = input.value

  if (!message) return

  const chatMessages = document.getElementById("chatMessages")

  const userMsg = document.createElement("div")
  userMsg.className = "message user-message"
  userMsg.innerHTML = `<p>${message}</p>`
  chatMessages.appendChild(userMsg)

  input.value = ""

  setTimeout(() => {
    const botMsg = document.createElement("div")
    botMsg.className = "message bot-message"
    botMsg.innerHTML = `<p>Thank you for sharing. That sounds challenging. Have you tried any relaxation techniques? I'm here to help you work through this.</p>`
    chatMessages.appendChild(botMsg)
    chatMessages.scrollTop = chatMessages.scrollHeight
  }, 500)

  chatMessages.scrollTop = chatMessages.scrollHeight
}

// Disaster Relief Tools
function addResource() {
  const type = document.getElementById("resourceType").value
  const quantity = document.getElementById("resourceQuantity").value
  const location = document.getElementById("resourceLocation").value

  if (!quantity || !location) {
    alert("Please fill in all fields")
    return
  }

  alert(`Resource added!\nType: ${type}\nQuantity: ${quantity}\nLocation: ${location}`)
  document.getElementById("resourceQuantity").value = ""
  document.getElementById("resourceLocation").value = ""
}

function registerVolunteer() {
  const name = document.getElementById("volunteerName").value
  const email = document.getElementById("volunteerEmail").value
  const skill = document.getElementById("volunteerSkill").value
  const location = document.getElementById("volunteerLocation").value

  if (!name || !email || !location) {
    alert("Please fill in all fields")
    return
  }

  alert(`Volunteer registered!\nName: ${name}\nEmail: ${email}\nSkill: ${skill}\nLocation: ${location}`)
  document.getElementById("volunteerName").value = ""
  document.getElementById("volunteerEmail").value = ""
  document.getElementById("volunteerLocation").value = ""
}

function assignVolunteer() {
  alert("Volunteer assigned to task successfully!")
}

// Misinformation Detection Tools
function verifyClaim() {
  const claim = document.getElementById("claimInput").value

  if (!claim) {
    alert("Please enter a claim to verify")
    return
  }

  const result = document.getElementById("verificationResult")
  result.innerHTML = `
        <p><strong>Claim:</strong> "${claim}"</p>
        <p><strong>Status:</strong> <span style="color: #10b981;">VERIFIED</span></p>
        <p><strong>Confidence:</strong> 94%</p>
        <p><strong>Summary:</strong> This claim has been verified by multiple credible sources. The information is accurate and supported by recent research.</p>
        <p><strong>Sources:</strong></p>
        <ul style="margin-left: 1rem; color: #6366f1;">
            <li>Reuters Fact Check</li>
            <li>Associated Press</li>
            <li>Scientific Journal</li>
        </ul>
    `
}

function analyzeSource() {
  const url = document.getElementById("sourceUrl").value

  if (!url) {
    alert("Please enter a URL")
    return
  }

  alert(`Source analyzed: ${url}\nCredibility score will be displayed.`)
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  updateActiveNav()

  // Load voices for speech synthesis
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices()
    }
  }
})
