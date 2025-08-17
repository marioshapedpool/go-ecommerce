package constants

const (
	TemplateRecoveryPassword = "recovery"
	TemplateRegisterUser     = "welcome"
	TemplateNewsletter       = "newsletter"
	TemplateUnsuscribe       = "unsuscribe"
)

var HTMLTemplates = map[string]string{
	TemplateRecoveryPassword: RecoveryPasswordHTML,
	TemplateRegisterUser:     WelcomeEmailHTML,
	TemplateNewsletter:       NewsletterWelcomeHTML,
	TemplateUnsuscribe:       UnsubscribeNewsletterHTML,
}

const RecoveryPasswordHTML = `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Recuperación de Contraseña - {{.CompanyName}}</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2a2a 100%);
        color: #333333;
        line-height: 1.6;
        padding: 0;
        margin: 0;
        min-height: 100vh;
      }

      .email-container {
        max-width: 680px;
        margin: 40px auto;
        background: linear-gradient(145deg, #ffffff 0%, #fefefe 100%);
        border-radius: 0;
        box-shadow: 
          0 25px 50px rgba(0, 0, 0, 0.25),
          0 0 0 1px rgba(255, 255, 255, 0.05);
        overflow: hidden;
        position: relative;
      }

      .luxury-border {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #d4af37 0%, #ffd700 50%, #d4af37 100%);
      }

      .header {
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        text-align: center;
        padding: 60px 40px 80px;
        position: relative;
        overflow: hidden;
      }

      .header::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image: 
          radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.1) 0%, transparent 50%);
      }

      .logo-container {
        position: relative;
        z-index: 2;
        margin-bottom: 30px;
      }

      .logo-placeholder {
        width: 120px;
        height: 120px;
        background: linear-gradient(135deg, #d4af37, #ffd700);
        border-radius: 50%;
        margin: 0 auto 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
        position: relative;
        overflow: hidden;
      }

      .logo-placeholder::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 60px;
        height: 60px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
      }

      .header h1 {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 15px;
        position: relative;
        z-index: 2;
        letter-spacing: 0.5px;
      }

      .header p {
        font-size: 16px;
        color: rgba(255, 255, 255, 0.8);
        font-weight: 300;
        position: relative;
        z-index: 2;
        max-width: 400px;
        margin: 0 auto;
      }

      .content {
        padding: 60px 50px;
        background: #ffffff;
        position: relative;
      }

      .fragrance-accent {
        position: absolute;
        top: -2px;
        right: 40px;
        width: 100px;
        height: 100px;
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(255, 215, 0, 0.1));
        border-radius: 50%;
        opacity: 0.5;
      }

      .greeting {
        font-family: 'Playfair Display', serif;
        font-size: 24px;
        font-weight: 500;
        margin-bottom: 25px;
        color: #1a1a1a;
        position: relative;
        z-index: 2;
      }

      .message {
        font-size: 16px;
        line-height: 1.8;
        margin-bottom: 35px;
        color: #4a4a4a;
        position: relative;
        z-index: 2;
        font-weight: 400;
      }

      .message strong {
        color: #d4af37;
        font-weight: 600;
      }

      .cta-container {
        text-align: center;
        margin: 50px 0;
        position: relative;
        z-index: 2;
      }

      .cta-button {
        background: linear-gradient(135deg, #d4af37 0%, #ffd700 100%);
        color: #1a1a1a !important;
        padding: 18px 40px;
        font-size: 16px;
        font-weight: 600;
        border-radius: 0;
        text-decoration: none;
        display: inline-block;
        box-shadow: 
          0 10px 30px rgba(212, 175, 55, 0.3),
          inset 0 1px 0 rgba(255, 255, 255, 0.2);
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
        border: 2px solid transparent;
        position: relative;
        overflow: hidden;
      }

      .cta-button::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: left 0.5s;
      }

      .cta-button:hover::before {
        left: 100%;
      }

      .cta-button:hover {
        transform: translateY(-2px);
        box-shadow: 
          0 15px 40px rgba(212, 175, 55, 0.4),
          inset 0 1px 0 rgba(255, 255, 255, 0.3);
      }

      .divider {
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent);
        margin: 40px 0;
      }

      .alternative-link {
        background: linear-gradient(135deg, #f8f9fa, #ffffff);
        border: 1px solid rgba(212, 175, 55, 0.2);
        padding: 25px;
        border-radius: 0;
        font-size: 14px;
        color: #666666;
        margin-bottom: 35px;
        position: relative;
        overflow: hidden;
      }

      .alternative-link::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: linear-gradient(90deg, #d4af37, #ffd700);
      }

      .alternative-link p {
        margin-bottom: 10px;
        font-weight: 500;
      }

      .alternative-link a {
        word-break: break-all;
        color: #d4af37;
        text-decoration: none;
        font-weight: 500;
        transition: color 0.3s ease;
      }

      .alternative-link a:hover {
        color: #b8941f;
      }

      .security-info {
        background: linear-gradient(135deg, #f8f9fa, #ffffff);
        border-left: 4px solid #d4af37;
        padding: 30px;
        border-radius: 0;
        font-size: 14px;
        color: #555555;
        margin-bottom: 30px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
      }

      .security-info p {
        margin-bottom: 12px;
        display: flex;
        align-items: flex-start;
        line-height: 1.6;
      }

      .security-info p:last-child {
        margin-bottom: 0;
      }

      .security-info strong {
        color: #d4af37;
        font-weight: 600;
      }

      .icon {
        margin-right: 10px;
        font-weight: 600;
        color: #d4af37;
        min-width: 20px;
      }

      .bottle-decoration {
        position: absolute;
        bottom: 20px;
        left: 30px;
        width: 60px;
        height: 80px;
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(255, 215, 0, 0.1));
        border-radius: 0 0 30px 30px;
        opacity: 0.3;
      }

      .bottle-decoration::before {
        content: '';
        position: absolute;
        top: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 20px;
        height: 15px;
        background: rgba(212, 175, 55, 0.2);
        border-radius: 3px 3px 0 0;
      }

      .footer {
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        text-align: center;
        padding: 40px 30px;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.7);
        position: relative;
      }

      .footer::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent);
      }

      .footer p {
        margin-bottom: 8px;
        line-height: 1.6;
      }

      .footer p:last-child {
        margin-bottom: 0;
      }

      .company-name {
        font-weight: 600;
        color: #d4af37;
        font-family: 'Playfair Display', serif;
        letter-spacing: 0.5px;
      }

      .support-email {
        color: #d4af37;
        text-decoration: none;
        font-weight: 500;
        transition: color 0.3s ease;
      }

      .support-email:hover {
        color: #ffd700;
      }

      @media (max-width: 768px) {
        .email-container {
          margin: 10px;
          border-radius: 0;
        }

        .header {
          padding: 40px 25px 60px;
        }

        .header h1 {
          font-size: 24px;
        }

        .content {
          padding: 40px 25px;
        }

        .greeting {
          font-size: 20px;
        }

        .cta-button {
          padding: 16px 30px;
          font-size: 15px;
        }

        .logo-placeholder {
          width: 100px;
          height: 100px;
        }

        .bottle-decoration {
          display: none;
        }

        .fragrance-accent {
          display: none;
        }
      }

      @media (max-width: 480px) {
        .content {
          padding: 30px 20px;
        }

        .header {
          padding: 30px 20px 40px;
        }

        .security-info,
        .alternative-link {
          padding: 20px;
        }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="luxury-border"></div>
      
      <div class="header">
        <div class="logo-container">
          <div class="logo-placeholder">
            <!-- Aquí puedes reemplazar con tu logo: <img src="tu-logo.png" alt="{{.CompanyName}}" style="width: 80px; height: auto;"> -->
          </div>
        </div>
        <h1>Recuperación de Contraseña</h1>
        <p>Restablece el acceso a tu cuenta de manera segura</p>
      </div>

      <div class="content">
        <div class="fragrance-accent"></div>
        <div class="bottle-decoration"></div>

        <div class="greeting">Estimado/a {{.UserName}},</div>

        <div class="message">
          Hemos recibido una solicitud para restablecer la contraseña de tu cuenta 
          asociada al correo electrónico <strong>{{.Email}}</strong>. 
          Para proceder con el restablecimiento de forma segura, utiliza el enlace proporcionado a continuación.
        </div>

        <div class="cta-container">
          <a href="{{.ResetURL}}" class="cta-button">
            Restablecer Contraseña
          </a>
        </div>

        <div class="divider"></div>

        <div class="alternative-link">
          <p>Si el botón no funciona correctamente, copia y pega el siguiente enlace en tu navegador:</p>
          <a href="{{.ResetURL}}">{{.ResetURL}}</a>
        </div>

        <div class="security-info">
          <p><span class="icon">🔒</span>Este enlace de recuperación expirará en <strong>{{.ExpirationTime}}</strong> por razones de seguridad.</p>
          <p><span class="icon">🛡️</span>Si no solicitaste este restablecimiento, puedes ignorar este mensaje de forma segura.</p>
          <p><span class="icon">🔐</span>Tu contraseña actual permanecerá activa hasta que completes el proceso de cambio.</p>
          <p><span class="icon">⚠️</span>Por tu seguridad, nunca compartas este enlace con terceros.</p>
        </div>

        <div class="message">
          Si necesitas asistencia adicional o tienes alguna pregunta sobre tu cuenta, 
          no dudes en contactar a nuestro equipo de atención al cliente.
        </div>
      </div>

      <div class="footer">
        <p>Este es un mensaje automático, por favor no responda a este correo electrónico.</p>
        <p>© {{.Year}} <span class="company-name">{{.CompanyName}}</span>. Todos los derechos reservados.</p>
        <p>Soporte: <a href="mailto:{{.SupportEmail}}" class="support-email">{{.SupportEmail}}</a></p>
      </div>
    </div>
  </body>
</html>`

const WelcomeEmailHTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Bienvenido a {{.CompanyName}} - Experiencia de Lujo</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2a2a 100%);
      color: #333333;
      line-height: 1.6;
      padding: 0;
      margin: 0;
      min-height: 100vh;
    }

    .email-container {
      max-width: 680px;
      margin: 40px auto;
      background: linear-gradient(145deg, #ffffff 0%, #fefefe 100%);
      border-radius: 0;
      box-shadow: 
        0 25px 50px rgba(0, 0, 0, 0.25),
        0 0 0 1px rgba(255, 255, 255, 0.05);
      overflow: hidden;
      position: relative;
    }

    .luxury-border {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #d4af37 0%, #ffd700 50%, #d4af37 100%);
    }

    .header {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      text-align: center;
      padding: 60px 40px 80px;
      position: relative;
      overflow: hidden;
    }

    .header::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.15) 0%, transparent 60%),
        radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.15) 0%, transparent 60%),
        radial-gradient(circle at 40% 40%, rgba(212, 175, 55, 0.1) 0%, transparent 50%);
    }

    .logo-container {
      position: relative;
      z-index: 2;
      margin-bottom: 40px;
    }

    .logo-placeholder {
      width: 140px;
      height: 140px;
      background: linear-gradient(135deg, #d4af37, #ffd700);
      border-radius: 50%;
      margin: 0 auto 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 
        0 15px 40px rgba(212, 175, 55, 0.4),
        inset 0 2px 4px rgba(255, 255, 255, 0.2);
      position: relative;
      overflow: hidden;
    }

    .logo-placeholder::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 70px;
      height: 70px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 50%;
    }

    .welcome-badge {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.9), rgba(255, 215, 0, 0.9));
      color: #1a1a1a;
      padding: 8px 20px;
      border-radius: 25px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
      display: inline-block;
      box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
    }

    .header h1 {
      font-family: 'Playfair Display', serif;
      font-size: 32px;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 20px;
      position: relative;
      z-index: 2;
      letter-spacing: 0.5px;
      line-height: 1.2;
    }

    .header .subtitle {
      font-size: 18px;
      color: rgba(255, 255, 255, 0.8);
      font-weight: 300;
      position: relative;
      z-index: 2;
      max-width: 450px;
      margin: 0 auto;
      font-style: italic;
    }

    .content {
      padding: 70px 50px;
      background: #ffffff;
      position: relative;
      text-align: center;
    }

    .fragrance-elements {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      opacity: 0.03;
      background-image: 
        radial-gradient(circle at 15% 25%, #d4af37 2px, transparent 2px),
        radial-gradient(circle at 85% 75%, #d4af37 1px, transparent 1px),
        radial-gradient(circle at 70% 15%, #d4af37 1.5px, transparent 1.5px);
      background-size: 80px 80px, 120px 120px, 100px 100px;
    }

    .welcome-message {
      position: relative;
      z-index: 2;
    }

    .greeting {
      font-family: 'Playfair Display', serif;
      font-size: 28px;
      font-weight: 500;
      margin-bottom: 30px;
      color: #1a1a1a;
      line-height: 1.3;
    }

    .greeting .name {
      color: #d4af37;
      font-weight: 600;
    }

    .message {
      font-size: 16px;
      line-height: 1.8;
      color: #4a4a4a;
      margin-bottom: 25px;
      max-width: 500px;
      margin-left: auto;
      margin-right: auto;
    }

    .message p {
      margin-bottom: 15px;
    }

    .message p:last-child {
      margin-bottom: 0;
    }

    .highlight-text {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(255, 215, 0, 0.1));
      padding: 25px 30px;
      border-radius: 0;
      border-left: 4px solid #d4af37;
      font-size: 18px;
      font-weight: 500;
      color: #2d2d2d;
      margin: 40px 0;
      font-family: 'Playfair Display', serif;
      font-style: italic;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 30px;
      margin: 50px 0;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .feature-item {
      background: linear-gradient(135deg, #fafafa, #ffffff);
      padding: 25px 20px;
      border-radius: 0;
      border-top: 2px solid #d4af37;
      text-align: center;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .feature-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    }

    .feature-icon {
      font-size: 24px;
      margin-bottom: 15px;
      color: #d4af37;
    }

    .feature-title {
      font-family: 'Playfair Display', serif;
      font-size: 16px;
      font-weight: 600;
      color: #2d2d2d;
      margin-bottom: 8px;
    }

    .feature-desc {
      font-size: 13px;
      color: #666666;
      line-height: 1.5;
    }

    .decorative-bottle {
      position: absolute;
      bottom: 30px;
      right: 40px;
      width: 40px;
      height: 60px;
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(255, 215, 0, 0.1));
      border-radius: 0 0 20px 20px;
      opacity: 0.4;
    }

    .decorative-bottle::before {
      content: '';
      position: absolute;
      top: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 12px;
      height: 12px;
      background: rgba(212, 175, 55, 0.2);
      border-radius: 2px 2px 0 0;
    }

    .decorative-bottle::after {
      content: '';
      position: absolute;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      width: 20px;
      height: 1px;
      background: rgba(212, 175, 55, 0.3);
    }

    .footer {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      text-align: center;
      padding: 40px 30px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.7);
      position: relative;
    }

    .footer::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent);
    }

    .footer p {
      margin-bottom: 8px;
      line-height: 1.6;
    }

    .footer p:last-child {
      margin-bottom: 0;
    }

    .company-name {
      font-weight: 600;
      color: #d4af37;
      font-family: 'Playfair Display', serif;
      letter-spacing: 0.5px;
    }

    @media (max-width: 768px) {
      .email-container {
        margin: 10px;
        border-radius: 0;
      }

      .header {
        padding: 40px 25px 60px;
      }

      .header h1 {
        font-size: 26px;
      }

      .content {
        padding: 50px 25px;
      }

      .greeting {
        font-size: 24px;
      }

      .logo-placeholder {
        width: 120px;
        height: 120px;
      }

      .features-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .decorative-bottle {
        display: none;
      }
    }

    @media (max-width: 480px) {
      .content {
        padding: 40px 20px;
      }

      .header {
        padding: 30px 20px 50px;
      }

      .greeting {
        font-size: 22px;
      }

      .header h1 {
        font-size: 24px;
      }

      .highlight-text {
        padding: 20px;
        font-size: 16px;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="luxury-border"></div>
    
    <div class="header">
      <div class="logo-container">
        <div class="logo-placeholder">
          <!-- Aquí puedes reemplazar con tu logo: <img src="tu-logo.png" alt="{{.CompanyName}}" style="width: 90px; height: auto;"> -->
        </div>
        <div class="welcome-badge">Nuevo Miembro</div>
      </div>
      <h1>Bienvenido a la Experiencia {{.CompanyName}}</h1>
      <p class="subtitle">Tu viaje hacia la excelencia olfativa comienza aquí</p>
    </div>

    <div class="content">
      <div class="fragrance-elements"></div>
      <div class="decorative-bottle"></div>
      
      <div class="welcome-message">
        <div class="greeting">
          Estimado/a <span class="name">{{.Name}}</span>,
        </div>

        <div class="message">
          <p>Tu cuenta ha sido creada exitosamente y ahora formas parte de nuestra exclusiva comunidad.</p>
          <p>Nos complace darte la bienvenida a un mundo donde cada fragancia cuenta una historia única y cada aroma despierta emociones extraordinarias.</p>
        </div>

        <div class="highlight-text">
          "El perfume es el arte invisible y memorable, el arte que completa la personalidad de quien lo lleva."
        </div>

        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">🌟</div>
            <div class="feature-title">Colecciones Exclusivas</div>
            <div class="feature-desc">Acceso a nuestras fragancias más selectas y ediciones limitadas</div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💎</div>
            <div class="feature-title">Experiencia Premium</div>
            <div class="feature-desc">Servicio personalizado y consultoría especializada en fragancias</div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🎁</div>
            <div class="feature-title">Beneficios Únicos</div>
            <div class="feature-desc">Ofertas exclusivas y lanzamientos anticipados para miembros</div>
          </div>
        </div>

        <div class="message">
          <p>Prepárate para descubrir un universo de aromas sofisticados que complementarán tu estilo y personalidad única.</p>
        </div>
      </div>
    </div>

    <div class="footer">
      <p>Este mensaje de bienvenida fue enviado automáticamente.</p>
      <p>© {{.Year}} <span class="company-name">{{.CompanyName}}</span>. Todos los derechos reservados.</p>
    </div>
  </div>
</body>
</html>`

const NewsletterWelcomeHTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Suscripción Confirmada - {{.CompanyName}} Newsletter</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2a2a 100%);
      color: #333333;
      line-height: 1.6;
      padding: 0;
      margin: 0;
      min-height: 100vh;
    }

    .email-container {
      max-width: 680px;
      margin: 40px auto;
      background: linear-gradient(145deg, #ffffff 0%, #fefefe 100%);
      border-radius: 0;
      box-shadow: 
        0 25px 50px rgba(0, 0, 0, 0.25),
        0 0 0 1px rgba(255, 255, 255, 0.05);
      overflow: hidden;
      position: relative;
    }

    .luxury-border {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #d4af37 0%, #ffd700 50%, #d4af37 100%);
    }

    .header {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      text-align: center;
      padding: 60px 40px 80px;
      position: relative;
      overflow: hidden;
    }

    .header::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image: 
        radial-gradient(circle at 25% 75%, rgba(212, 175, 55, 0.12) 0%, transparent 55%),
        radial-gradient(circle at 75% 25%, rgba(255, 215, 0, 0.12) 0%, transparent 55%),
        radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.08) 0%, transparent 45%);
    }

    .logo-container {
      position: relative;
      z-index: 2;
      margin-bottom: 35px;
    }

    .logo-placeholder {
      width: 130px;
      height: 130px;
      background: linear-gradient(135deg, #d4af37, #ffd700);
      border-radius: 50%;
      margin: 0 auto 25px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 
        0 12px 35px rgba(212, 175, 55, 0.35),
        inset 0 2px 4px rgba(255, 255, 255, 0.2);
      position: relative;
      overflow: hidden;
    }

    .logo-placeholder::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 65px;
      height: 65px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 50%;
    }

    .newsletter-badge {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.9), rgba(255, 215, 0, 0.9));
      color: #1a1a1a;
      padding: 8px 22px;
      border-radius: 25px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 20px;
      display: inline-block;
      box-shadow: 0 5px 15px rgba(212, 175, 55, 0.3);
    }

    .header h1 {
      font-family: 'Playfair Display', serif;
      font-size: 30px;
      font-weight: 600;
      color: #ffffff;
      margin-bottom: 18px;
      position: relative;
      z-index: 2;
      letter-spacing: 0.5px;
      line-height: 1.2;
    }

    .header .subtitle {
      font-size: 17px;
      color: rgba(255, 255, 255, 0.8);
      font-weight: 300;
      position: relative;
      z-index: 2;
      max-width: 420px;
      margin: 0 auto;
      font-style: italic;
    }

    .content {
      padding: 65px 50px;
      background: #ffffff;
      position: relative;
      text-align: center;
    }

    .newsletter-pattern {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      opacity: 0.025;
      background-image: 
        linear-gradient(45deg, transparent 40%, rgba(212, 175, 55, 0.3) 41%, rgba(212, 175, 55, 0.3) 43%, transparent 44%),
        linear-gradient(-45deg, transparent 40%, rgba(212, 175, 55, 0.3) 41%, rgba(212, 175, 55, 0.3) 43%, transparent 44%);
      background-size: 120px 120px;
    }

    .confirmation-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #d4af37, #ffd700);
      border-radius: 50%;
      margin: 0 auto 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 35px;
      color: #1a1a1a;
      box-shadow: 0 8px 25px rgba(212, 175, 55, 0.3);
      position: relative;
      z-index: 2;
    }

    .greeting {
      font-family: 'Playfair Display', serif;
      font-size: 26px;
      font-weight: 500;
      margin-bottom: 25px;
      color: #1a1a1a;
      line-height: 1.3;
      position: relative;
      z-index: 2;
    }

    .email-highlight {
      color: #d4af37;
      font-weight: 600;
    }

    .message {
      font-size: 16px;
      line-height: 1.8;
      color: #4a4a4a;
      margin-bottom: 30px;
      max-width: 520px;
      margin-left: auto;
      margin-right: auto;
      position: relative;
      z-index: 2;
    }

    .message p {
      margin-bottom: 18px;
    }

    .message p:last-child {
      margin-bottom: 0;
    }

    .newsletter-promise {
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.08), rgba(255, 215, 0, 0.08));
      padding: 30px 35px;
      border-radius: 0;
      border-left: 4px solid #d4af37;
      font-size: 17px;
      font-weight: 500;
      color: #2d2d2d;
      margin: 45px 0;
      font-family: 'Playfair Display', serif;
      font-style: italic;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
      position: relative;
      z-index: 2;
    }

    .what-to-expect {
      margin: 50px 0;
      position: relative;
      z-index: 2;
    }

    .expect-title {
      font-family: 'Playfair Display', serif;
      font-size: 22px;
      font-weight: 600;
      color: #1a1a1a;
      margin-bottom: 35px;
    }

    .expect-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 25px;
      max-width: 580px;
      margin: 0 auto;
    }

    .expect-item {
      background: linear-gradient(135deg, #fafafa, #ffffff);
      padding: 25px 20px;
      border-radius: 0;
      border-top: 2px solid #d4af37;
      text-align: center;
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .expect-item:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
    }

    .expect-icon {
      font-size: 28px;
      margin-bottom: 12px;
      color: #d4af37;
    }

    .expect-text {
      font-size: 14px;
      color: #555555;
      line-height: 1.5;
      font-weight: 500;
    }

    .frequency-info {
      background: linear-gradient(135deg, #f8f9fa, #ffffff);
      border: 1px solid rgba(212, 175, 55, 0.2);
      padding: 25px 30px;
      border-radius: 0;
      font-size: 14px;
      color: #666666;
      margin: 40px 0 30px;
      position: relative;
      overflow: hidden;
      z-index: 2;
    }

    .frequency-info::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, #d4af37, #ffd700);
    }

    .frequency-info p {
      margin-bottom: 8px;
      line-height: 1.6;
    }

    .frequency-info p:last-child {
      margin-bottom: 0;
    }

    .frequency-info strong {
      color: #d4af37;
      font-weight: 600;
    }

    .decorative-elements {
      position: absolute;
      bottom: 40px;
      left: 40px;
      right: 40px;
      height: 30px;
      opacity: 0.1;
    }

    .decorative-bottle-left {
      position: absolute;
      left: 0;
      bottom: 0;
      width: 25px;
      height: 35px;
      background: linear-gradient(135deg, rgba(212, 175, 55, 0.4), rgba(255, 215, 0, 0.4));
      border-radius: 0 0 12px 12px;
    }

    .decorative-bottle-left::before {
      content: '';
      position: absolute;
      top: -5px;
      left: 50%;
      transform: translateX(-50%);
      width: 8px;
      height: 8px;
      background: rgba(212, 175, 55, 0.3);
      border-radius: 1px 1px 0 0;
    }

    .decorative-bottle-right {
      position: absolute;
      right: 0;
      bottom: 0;
      width: 30px;
      height: 40px;
      background: linear-gradient(135deg, rgba(255, 215, 0, 0.4), rgba(212, 175, 55, 0.4));
      border-radius: 0 0 15px 15px;
    }

    .decorative-bottle-right::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 50%;
      transform: translateX(-50%);
      width: 10px;
      height: 10px;
      background: rgba(255, 215, 0, 0.3);
      border-radius: 2px 2px 0 0;
    }

    .footer {
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      text-align: center;
      padding: 40px 30px;
      font-size: 13px;
      color: rgba(255, 255, 255, 0.7);
      position: relative;
    }

    .footer::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent);
    }

    .footer p {
      margin-bottom: 8px;
      line-height: 1.6;
    }

    .footer p:last-child {
      margin-bottom: 0;
    }

    .company-name {
      font-weight: 600;
      color: #d4af37;
      font-family: 'Playfair Display', serif;
      letter-spacing: 0.5px;
    }

    .unsubscribe-link {
      color: rgba(255, 255, 255, 0.6);
      text-decoration: none;
      font-size: 12px;
      transition: color 0.3s ease;
    }

    .unsubscribe-link:hover {
      color: #d4af37;
    }

    @media (max-width: 768px) {
      .email-container {
        margin: 10px;
        border-radius: 0;
      }

      .header {
        padding: 40px 25px 60px;
      }

      .header h1 {
        font-size: 26px;
      }

      .content {
        padding: 50px 25px;
      }

      .greeting {
        font-size: 22px;
      }

      .logo-placeholder {
        width: 110px;
        height: 110px;
      }

      .expect-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .decorative-elements {
        display: none;
      }

      .newsletter-promise {
        padding: 25px;
        font-size: 16px;
      }
    }

    @media (max-width: 480px) {
      .content {
        padding: 40px 20px;
      }

      .header {
        padding: 30px 20px 50px;
      }

      .greeting {
        font-size: 20px;
      }

      .header h1 {
        font-size: 24px;
      }

      .confirmation-icon {
        width: 70px;
        height: 70px;
        font-size: 30px;
      }

      .frequency-info {
        padding: 20px;
      }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="luxury-border"></div>
    
    <div class="header">
      <div class="logo-container">
        <div class="logo-placeholder">
          <!-- Aquí puedes reemplazar con tu logo: <img src="tu-logo.png" alt="{{.CompanyName}}" style="width: 85px; height: auto;"> -->
        </div>
        <div class="newsletter-badge">Newsletter</div>
      </div>
      <h1>Suscripción Confirmada</h1>
      <p class="subtitle">Ahora recibirás nuestras exclusivas novedades y secretos aromáticos</p>
    </div>

    <div class="content">
      <div class="newsletter-pattern"></div>
      <div class="decorative-elements">
        <div class="decorative-bottle-left"></div>
        <div class="decorative-bottle-right"></div>
      </div>
      
      <div class="confirmation-icon">✓</div>

      <div class="greeting">
        ¡Perfecto! Tu correo <span class="email-highlight">{{.Email}}</span> ha sido registrado exitosamente.
      </div>

      <div class="message">
        <p>Te damos la bienvenida a nuestro exclusivo newsletter de {{.CompanyName}}, donde compartimos las últimas tendencias en fragancias de lujo, lanzamientos exclusivos y secretos del mundo de la perfumería.</p>
        <p>Tu suscripción ha sido confirmada y ahora formas parte de nuestra selecta comunidad de amantes de las fragancias excepcionales.</p>
      </div>

      <div class="newsletter-promise">
        "Cada correo será una invitación a descubrir nuevos mundos aromáticos y experiencias olfativas únicas."
      </div>

      <div class="what-to-expect">
        <div class="expect-title">¿Qué puedes esperar?</div>
        <div class="expect-grid">
          <div class="expect-item">
            <div class="expect-icon">🌟</div>
            <div class="expect-text">Lanzamientos exclusivos y colecciones limitadas</div>
          </div>
          <div class="expect-item">
            <div class="expect-icon">💎</div>
            <div class="expect-text">Ofertas especiales solo para suscriptores</div>
          </div>
          <div class="expect-item">
            <div class="expect-icon">📖</div>
            <div class="expect-text">Guías y consejos de expertos en perfumería</div>
          </div>
          <div class="expect-item">
            <div class="expect-icon">🎨</div>
            <div class="expect-text">Historias detrás de nuestras creaciones</div>
          </div>
        </div>
      </div>

      <div class="frequency-info">
        <p><strong>Frecuencia:</strong> Recibirás nuestro newsletter mensualmente, siempre con contenido cuidadosamente curado.</p>
        <p><strong>Privacidad:</strong> Tu información está completamente segura y nunca será compartida con terceros.</p>
        <p><strong>Control total:</strong> Puedes cancelar tu suscripción en cualquier momento con un solo clic.</p>
      </div>

      <div class="message">
        <p>Gracias por confiar en {{.CompanyName}} y por permitirnos acompañarte en tu viaje aromático.</p>
      </div>
    </div>

    <div class="footer">
      <p>Has recibido este correo porque te suscribiste a nuestro newsletter.</p>
      <p>© {{.Year}} <span class="company-name">{{.CompanyName}}</span>. Todos los derechos reservados.</p>
      <p><a href="#" class="unsubscribe-link">Cancelar suscripción</a></p>
    </div>
  </div>
</body>
</html>`

const UnsubscribeNewsletterHTML = `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cancelar Suscripción - {{.CompanyName}}</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2a2a 100%);
        color: #333333;
        line-height: 1.6;
        padding: 0;
        margin: 0;
        min-height: 100vh;
      }

      .email-container {
        max-width: 680px;
        margin: 40px auto;
        background: linear-gradient(145deg, #ffffff 0%, #fefefe 100%);
        border-radius: 0;
        box-shadow: 
          0 25px 50px rgba(0, 0, 0, 0.25),
          0 0 0 1px rgba(255, 255, 255, 0.05);
        overflow: hidden;
        position: relative;
      }

      .luxury-border {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, #d4af37 0%, #ffd700 50%, #d4af37 100%);
      }

      .header {
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        text-align: center;
        padding: 60px 40px 80px;
        position: relative;
        overflow: hidden;
      }

      .header::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image: 
          radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 215, 0, 0.1) 0%, transparent 50%);
      }

      .logo-container {
        position: relative;
        z-index: 2;
        margin-bottom: 30px;
      }

      .logo-placeholder {
        width: 120px;
        height: 120px;
        background: linear-gradient(135deg, #d4af37, #ffd700);
        border-radius: 50%;
        margin: 0 auto 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 30px rgba(212, 175, 55, 0.3);
        position: relative;
        overflow: hidden;
      }

      .logo-placeholder::before {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 60px;
        height: 60px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
      }

      .header h1 {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        font-weight: 600;
        color: #ffffff;
        margin-bottom: 15px;
        position: relative;
        z-index: 2;
        letter-spacing: 0.5px;
      }

      .header p {
        font-size: 16px;
        color: rgba(255, 255, 255, 0.8);
        font-weight: 300;
        position: relative;
        z-index: 2;
        max-width: 400px;
        margin: 0 auto;
      }

      .content {
        padding: 60px 50px;
        background: #ffffff;
        position: relative;
      }

      .fragrance-accent {
        position: absolute;
        top: -2px;
        right: 40px;
        width: 100px;
        height: 100px;
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(255, 215, 0, 0.1));
        border-radius: 50%;
        opacity: 0.5;
      }

      .greeting {
        font-family: 'Playfair Display', serif;
        font-size: 24px;
        font-weight: 500;
        margin-bottom: 25px;
        color: #1a1a1a;
        position: relative;
        z-index: 2;
      }

      .email-highlight {
        color: #d4af37;
        font-weight: 600;
      }

      .message {
        font-size: 16px;
        line-height: 1.8;
        margin-bottom: 35px;
        color: #4a4a4a;
        position: relative;
        z-index: 2;
        font-weight: 400;
      }

      .message strong {
        color: #d4af37;
        font-weight: 600;
      }

      .sad-note {
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.08), rgba(255, 215, 0, 0.08));
        padding: 25px 30px;
        border-radius: 0;
        border-left: 4px solid #d4af37;
        font-size: 16px;
        color: #555555;
        margin: 35px 0;
        font-style: italic;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        position: relative;
        z-index: 2;
      }

      .cta-container {
        text-align: center;
        margin: 50px 0;
        position: relative;
        z-index: 2;
      }

      .cta-button {
        background: linear-gradient(135deg, #d4af37 0%, #ffd700 100%);
        color: #1a1a1a !important;
        padding: 18px 40px;
        font-size: 16px;
        font-weight: 600;
        border-radius: 0;
        text-decoration: none;
        display: inline-block;
        box-shadow: 
          0 10px 30px rgba(212, 175, 55, 0.3),
          inset 0 1px 0 rgba(255, 255, 255, 0.2);
        transition: all 0.3s ease;
        text-transform: uppercase;
        letter-spacing: 1px;
        border: 2px solid transparent;
        position: relative;
        overflow: hidden;
      }

      .cta-button::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
        transition: left 0.5s;
      }

      .cta-button:hover::before {
        left: 100%;
      }

      .cta-button:hover {
        transform: translateY(-2px);
        box-shadow: 
          0 15px 40px rgba(212, 175, 55, 0.4),
          inset 0 1px 0 rgba(255, 255, 255, 0.3);
      }

      .divider {
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent);
        margin: 40px 0;
      }

      .alternative-link {
        background: linear-gradient(135deg, #f8f9fa, #ffffff);
        border: 1px solid rgba(212, 175, 55, 0.2);
        padding: 25px;
        border-radius: 0;
        font-size: 14px;
        color: #666666;
        margin-bottom: 35px;
        position: relative;
        overflow: hidden;
      }

      .alternative-link::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: linear-gradient(90deg, #d4af37, #ffd700);
      }

      .alternative-link p {
        margin-bottom: 10px;
        font-weight: 500;
      }

      .alternative-link a {
        word-break: break-all;
        color: #d4af37;
        text-decoration: none;
        font-weight: 500;
        transition: color 0.3s ease;
      }

      .alternative-link a:hover {
        color: #b8941f;
      }

      .options-info {
        background: linear-gradient(135deg, #f8f9fa, #ffffff);
        border-left: 4px solid #d4af37;
        padding: 30px;
        border-radius: 0;
        font-size: 14px;
        color: #555555;
        margin-bottom: 30px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
      }

      .options-info p {
        margin-bottom: 12px;
        display: flex;
        align-items: flex-start;
        line-height: 1.6;
      }

      .options-info p:last-child {
        margin-bottom: 0;
      }

      .options-info strong {
        color: #d4af37;
        font-weight: 600;
      }

      .icon {
        margin-right: 10px;
        font-weight: 600;
        color: #d4af37;
        min-width: 20px;
      }

      .stay-connected {
        text-align: center;
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), rgba(255, 215, 0, 0.05));
        padding: 30px;
        margin: 35px 0;
        border-radius: 0;
        border: 1px solid rgba(212, 175, 55, 0.1);
      }

      .stay-connected h3 {
        font-family: 'Playfair Display', serif;
        font-size: 18px;
        color: #1a1a1a;
        margin-bottom: 15px;
      }

      .stay-connected p {
        font-size: 14px;
        color: #666666;
        line-height: 1.6;
      }

      .bottle-decoration {
        position: absolute;
        bottom: 20px;
        left: 30px;
        width: 60px;
        height: 80px;
        background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(255, 215, 0, 0.1));
        border-radius: 0 0 30px 30px;
        opacity: 0.3;
      }

      .bottle-decoration::before {
        content: '';
        position: absolute;
        top: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 20px;
        height: 15px;
        background: rgba(212, 175, 55, 0.2);
        border-radius: 3px 3px 0 0;
      }

      .footer {
        background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
        text-align: center;
        padding: 40px 30px;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.7);
        position: relative;
      }

      .footer::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.5), transparent);
      }

      .footer p {
        margin-bottom: 8px;
        line-height: 1.6;
      }

      .footer p:last-child {
        margin-bottom: 0;
      }

      .company-name {
        font-weight: 600;
        color: #d4af37;
        font-family: 'Playfair Display', serif;
        letter-spacing: 0.5px;
      }

      .support-email {
        color: #d4af37;
        text-decoration: none;
        font-weight: 500;
        transition: color 0.3s ease;
      }

      .support-email:hover {
        color: #ffd700;
      }

      @media (max-width: 768px) {
        .email-container {
          margin: 10px;
          border-radius: 0;
        }

        .header {
          padding: 40px 25px 60px;
        }

        .header h1 {
          font-size: 24px;
        }

        .content {
          padding: 40px 25px;
        }

        .greeting {
          font-size: 20px;
        }

        .cta-button {
          padding: 16px 30px;
          font-size: 15px;
        }

        .logo-placeholder {
          width: 100px;
          height: 100px;
        }

        .bottle-decoration {
          display: none;
        }

        .fragrance-accent {
          display: none;
        }
      }

      @media (max-width: 480px) {
        .content {
          padding: 30px 20px;
        }

        .header {
          padding: 30px 20px 40px;
        }

        .options-info,
        .alternative-link,
        .stay-connected {
          padding: 20px;
        }
      }
    </style>
  </head>
  <body>
    <div class="email-container">
      <div class="luxury-border"></div>
      
      <div class="header">
        <div class="logo-container">
          <div class="logo-placeholder">
            <!-- Aquí puedes reemplazar con tu logo: <img src="tu-logo.png" alt="{{.CompanyName}}" style="width: 80px; height: auto;"> -->
          </div>
        </div>
        <h1>Cancelar Suscripción</h1>
        <p>Lamentamos verte partir de nuestra exclusiva comunidad</p>
      </div>

      <div class="content">
        <div class="fragrance-accent"></div>
        <div class="bottle-decoration"></div>

        <div class="greeting">Solicitud de cancelación para <span class="email-highlight">{{.Email}}</span></div>

        <div class="message">
          Hemos recibido tu solicitud para cancelar la suscripción al newsletter de <strong>{{.CompanyName}}</strong>. 
          Aunque respetamos tu decisión, nos entristece perderte como parte de nuestra selecta comunidad de amantes de las fragancias.
        </div>

        <div class="sad-note">
          "Cada aroma tiene su momento perfecto. Quizás el tuyo regrese en otra estación..."
        </div>

        <div class="cta-container">
          <a href="{{.UnsubscribeURL}}" class="cta-button">
            Confirmar Cancelación
          </a>
        </div>

        <div class="divider"></div>

        <div class="alternative-link">
          <p>Si el botón no funciona correctamente, copia y pega el siguiente enlace en tu navegador:</p>
          <a href="{{.UnsubscribeURL}}">{{.UnsubscribeURL}}</a>
        </div>

        <div class="options-info">
          <p><span class="icon">⏰</span>Este enlace de cancelación expirará en <strong>{{.ExpirationTime}}</strong> por razones de seguridad.</p>
          <p><span class="icon">🔄</span>Si cambias de opinión, siempre puedes volver a suscribirte en nuestro sitio web.</p>
          <p><span class="icon">📧</span>Una vez confirmada, no recibirás más correos promocionales de nuestra parte.</p>
          <p><span class="icon">🛡️</span>Si no solicitaste esta cancelación, puedes ignorar este mensaje de forma segura.</p>
        </div>

        <div class="stay-connected">
          <h3>¿Prefieres seguir conectado de otra manera?</h3>
          <p>Síguenos en nuestras redes sociales para mantenerte al día con nuestras últimas creaciones sin recibir correos electrónicos.</p>
        </div>

        <div class="message">
          Si tienes alguna pregunta o deseas comentarnos el motivo de tu partida para mejorar nuestro servicio, 
          no dudes en contactar a nuestro equipo de atención al cliente.
        </div>
      </div>

      <div class="footer">
        <p>Este es un mensaje automático relacionado con tu suscripción al newsletter.</p>
        <p>© {{.Year}} <span class="company-name">{{.CompanyName}}</span>. Todos los derechos reservados.</p>
        <p>Soporte: <a href="mailto:{{.SupportEmail}}" class="support-email">{{.SupportEmail}}</a></p>
      </div>
    </div>
  </body>
</html>`
