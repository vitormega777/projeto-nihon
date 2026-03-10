/* ========================================
   MENU RESPONSIVO
   ======================================== */

function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Fechar menu ao clicar em um link
document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
        const navMenu = document.querySelector('.nav-menu');
        navMenu.classList.remove('active');
    });
});

/* ========================================
   SCROLL SUAVE PARA SEÇÕES
   ======================================== */

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ========================================
   NEWSLETTER
   ======================================== */

function inscreverNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Simular envio
    alert(`✅ Obrigado por se inscrever! Você receberá atualizações no email: ${email}`);
    event.target.reset();
}

/* ========================================
   FORMULÁRIO DE CONTATO
   ======================================== */

function enviarFormulario(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;
    
    // Validação simples
    if (!nome || !email || !assunto || !mensagem) {
        alert('❌ Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    // Simular envio
    console.log('Formulário enviado:', {
        nome,
        email,
        telefone,
        assunto,
        mensagem
    });
    
    alert(`✅ Mensagem enviada com sucesso, ${nome}!\\n\\nEntraremos em contato em breve pelo email: ${email}`);
    event.target.reset();
}

/* ========================================
   FAQ - TOGGLE
   ======================================== */

function toggleFAQ(element) {
    const faqItem = element.parentElement;
    
    // Fechar outras FAQs abertas
    document.querySelectorAll('.faq-item.active').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle da FAQ atual
    faqItem.classList.toggle('active');
}

/* ========================================
   ANIMAÇÃO AO SCROLL
   ======================================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar cards
document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

/* ========================================
   DARK MODE (Opcional)
   ======================================== */

// Verificar preferência do usuário por dark mode
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Usuário prefere dark mode - pode implementar aqui
}

/* ========================================
   ANALYTICS SIMPLES
   ======================================== */

// Registrar cliques nos botões
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', function() {
        console.log('Botão clicado:', this.textContent);
    });
});

/* ========================================
   KEYFRAME PARA ANIMAÇÃO AO SCROLL
   ======================================== */

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);