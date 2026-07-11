(function(){
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    let light = false;
 
    themeToggle.addEventListener('click', function(){
      light = !light;
      body.setAttribute('data-theme', light ? 'light' : 'dark');
      themeToggle.setAttribute('aria-pressed', String(light));
      themeToggle.textContent = light ? '🌙' : '☀️';
    });
 
    const burger = document.getElementById('burgerBtn');
    const navLinks = document.getElementById('navLinks');
    burger.addEventListener('click', function(){
      const isOpen = navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click', function(){
        navLinks.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
 
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    form.addEventListener('submit', function(e){
      e.preventDefault();
      status.textContent = 'mensagem enviada com sucesso. em breve eu respondo.';
      status.classList.add('show');
      form.reset();
    });
  })();