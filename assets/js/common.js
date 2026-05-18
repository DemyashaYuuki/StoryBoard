const GENRES=['Fantasy','Science fiction','Mystery','Romance','Horror','Adventure','Drama','Comedy'];
const LANGS={
  en:{label:'EN',flag:'🇺🇸',name:'English'},
  pt:{label:'PT',flag:'🇵🇹',name:'Português'},
  es:{label:'ES',flag:'🇪🇸',name:'Español'},
  fr:{label:'FR',flag:'🇫🇷',name:'Français'},
  de:{label:'DE',flag:'🇩🇪',name:'Deutsch'},
  it:{label:'IT',flag:'🇮🇹',name:'Italiano'},
  ru:{label:'RU',flag:'🇷🇺',name:'Русский'},
  ja:{label:'JA',flag:'🇯🇵',name:'日本語'},
  zh:{label:'ZH',flag:'🇨🇳',name:'中文'},
  ar:{label:'AR',flag:'🇸🇦',name:'العربية'},
  da:{label:'DA',flag:'🇩🇰',name:'Dansk'},
  fi:{label:'FI',flag:'🇫🇮',name:'Suomi'},
  el:{label:'EL',flag:'🇬🇷',name:'Ελληνικά'}
};
const I18N={
 en:{
  appTitle:'Collaborative Stories',tagline:'write together',home:'Home',stories:'Stories',create:'Create',settings:'Settings',login:'Login',register:'Register',exit:'Exit',start:'Start',theme:'Theme',language:'Language',
  heroKicker:'Modern story studio',heroTitle:'Create stories together',heroText:'Welcome, {name}. Start a new story, continue another author’s idea, or read finished works.',createStory:'Create story',browseStories:'Browse stories',readContinue:'Read & continue',readContinueText:'Open available stories and add your fragment.',startStory:'Start a story',startStoryText:'Add a title, genre, cover and short premise.',yourProfile:'Your profile',yourProfileText:'Change avatar, email, password and preferences.',recentStories:'Recent stories',seeAll:'See all',noStories:'No stories yet. Create the first one.',
  welcomeBack:'Welcome back',signInHelp:'Sign in with your name or email.',nameOrEmail:'Name or email',password:'Password',noAccount:'No account?',createOne:'Create one',wrongLogin:'Wrong email/name or password.',
  createAccount:'Create account',createAccountText:'Start writing stories with other authors.',name:'Name',email:'Email',confirmPassword:'Confirm password',dateOfBirth:'Date of birth',ageHelp:'You must be at least 14 years old to use this site.',invalidBirthDate:'Enter a valid date of birth.',ageRestricted:'You must be at least 14 years old to create an account and enter the site.',alreadyAccount:'Already have an account?',fillRequired:'Fill in all required fields.',passwordsDoNotMatch:'Passwords do not match.',emailUsed:'This email is already used.',
  createPageTitle:'Create a story',createPageText:'Keep it simple: a clear premise is enough for others to join.',title:'Title',genre:'Genre',description:'Description',descriptionPlaceholder:'What is the story about?',createAndOpen:'Create and open',coverImage:'Cover image',coverAdd:'Click to add a cover',coverHelp:'The cover makes the story feel like a real book.',titleRequired:'Title is required.',coverPreview:'Cover preview',
  storiesTitle:'Stories',storiesSubtitle:'Find a story and continue writing.',newStory:'New story',searchPlaceholder:'Search by title or description',allGenres:'All genres',available:'Available',completed:'Completed',nothingFound:'Nothing found.',noDescription:'No description',paragraphs:'paragraphs',writers:'writers',open:'Open',read:'Read',story:'Story',
  settingsTitle:'Settings',settingsSubtitle:'Manage your profile and account security.',profile:'Profile',bio:'Bio',favouriteGenres:'Favourite genres',prefsPlaceholder:'Drama, Fantasy',saveProfile:'Save profile',passwordSection:'Password',currentPassword:'Current password',newPassword:'New password',confirmNewPassword:'Confirm new password',changePassword:'Change password',nameEmailRequired:'Name and email are required.',profileUpdated:'Profile updated.',currentPasswordWrong:'Current password is incorrect.',newPasswordShort:'New password must have at least 6 characters.',newPasswordsMismatch:'New passwords do not match.',passwordChanged:'Password changed.',
  backToStories:'Back to stories',continueStory:'Continue the story',yourParagraph:'Your paragraph',paragraphPlaceholder:'Write the next fragment...',addImages:'Add images',publishParagraph:'Publish paragraph',finishStory:'Finish story',deleteStory:'Delete story',delete:'Delete',addComment:'Add a comment',send:'Send',storyChat:'Story chat',messagePlaceholder:'Message',noMessages:'No messages yet.',storyNotFound:'Story not found.',noParagraphs:'No paragraphs yet. Be the first to continue this story.',words:'words',onlyCreatorFinish:'Only the creator can finish the story.',onlyCreatorDelete:'Only the creator can delete the story.',deleteStoryConfirm:'Delete this story?',deleteParagraphConfirm:'Delete this paragraph?',deleteParagraphDenied:'You can delete only your paragraph.',
  tutorialKicker:'Quick tutorial',tutorialWelcomeTitle:'Welcome',tutorialWelcomeText:'This site lets several authors create one story together.',tutorialStoriesTitle:'Stories',tutorialStoriesText:'Open “Stories” to read, search, join, or continue a story.',tutorialWritingTitle:'Writing',tutorialWritingText:'Inside a story you can add a paragraph, upload images, react and comment.',tutorialSettingsTitle:'Settings',tutorialSettingsText:'Update your profile, email and password in Settings. The chat is always in the corner of a story page.',skip:'Skip',next:'Next',finish:'Finish'
 },
 pt:{
  appTitle:'Histórias Colaborativas',tagline:'escrever em conjunto',home:'Início',stories:'Histórias',create:'Criar',settings:'Definições',login:'Entrar',register:'Registar',exit:'Sair',start:'Começar',theme:'Tema',language:'Idioma',
  heroKicker:'Estúdio moderno de histórias',heroTitle:'Cria histórias em conjunto',heroText:'Bem-vindo, {name}. Começa uma nova história, continua a ideia de outro autor ou lê obras terminadas.',createStory:'Criar história',browseStories:'Ver histórias',readContinue:'Ler e continuar',readContinueText:'Abre histórias disponíveis e adiciona o teu fragmento.',startStory:'Começar história',startStoryText:'Adiciona título, género, capa e uma premissa curta.',yourProfile:'O teu perfil',yourProfileText:'Altera avatar, email, palavra-passe e preferências.',recentStories:'Histórias recentes',seeAll:'Ver tudo',noStories:'Ainda não há histórias. Cria a primeira.',
  welcomeBack:'Bem-vindo de volta',signInHelp:'Entra com o teu nome ou email.',nameOrEmail:'Nome ou email',password:'Palavra-passe',noAccount:'Não tens conta?',createOne:'Criar uma',wrongLogin:'Email/nome ou palavra-passe incorretos.',
  createAccount:'Criar conta',createAccountText:'Começa a escrever histórias com outros autores.',name:'Nome',email:'Email',confirmPassword:'Confirmar palavra-passe',dateOfBirth:'Data de nascimento',ageHelp:'Tens de ter pelo menos 14 anos para usar este site.',invalidBirthDate:'Indica uma data de nascimento válida.',ageRestricted:'Tens de ter pelo menos 14 anos para criar uma conta e entrar no site.',alreadyAccount:'Já tens conta?',fillRequired:'Preenche todos os campos obrigatórios.',passwordsDoNotMatch:'As palavras-passe não coincidem.',emailUsed:'Este email já está a ser usado.',
  createPageTitle:'Criar uma história',createPageText:'Mantém simples: uma premissa clara é suficiente para outros participarem.',title:'Título',genre:'Género',description:'Descrição',descriptionPlaceholder:'Sobre o que é a história?',createAndOpen:'Criar e abrir',coverImage:'Imagem de capa',coverAdd:'Clica para adicionar capa',coverHelp:'A capa faz a história parecer um livro real.',titleRequired:'O título é obrigatório.',coverPreview:'Pré-visualização da capa',
  storiesTitle:'Histórias',storiesSubtitle:'Encontra uma história e continua a escrever.',newStory:'Nova história',searchPlaceholder:'Pesquisar por título ou descrição',allGenres:'Todos os géneros',available:'Disponíveis',completed:'Terminadas',nothingFound:'Nada encontrado.',noDescription:'Sem descrição',paragraphs:'parágrafos',writers:'autores',open:'Abrir',read:'Ler',story:'História',
  settingsTitle:'Definições',settingsSubtitle:'Gere o perfil e a segurança da conta.',profile:'Perfil',bio:'Bio',favouriteGenres:'Géneros favoritos',prefsPlaceholder:'Drama, Fantasia',saveProfile:'Guardar perfil',passwordSection:'Palavra-passe',currentPassword:'Palavra-passe atual',newPassword:'Nova palavra-passe',confirmNewPassword:'Confirmar nova palavra-passe',changePassword:'Alterar palavra-passe',nameEmailRequired:'Nome e email são obrigatórios.',profileUpdated:'Perfil atualizado.',currentPasswordWrong:'A palavra-passe atual está incorreta.',newPasswordShort:'A nova palavra-passe deve ter pelo menos 6 caracteres.',newPasswordsMismatch:'As novas palavras-passe não coincidem.',passwordChanged:'Palavra-passe alterada.',
  backToStories:'Voltar às histórias',continueStory:'Continuar a história',yourParagraph:'O teu parágrafo',paragraphPlaceholder:'Escreve o próximo fragmento...',addImages:'Adicionar imagens',publishParagraph:'Publicar parágrafo',finishStory:'Terminar história',deleteStory:'Apagar história',delete:'Apagar',addComment:'Adicionar comentário',send:'Enviar',storyChat:'Chat da história',messagePlaceholder:'Mensagem',noMessages:'Ainda não há mensagens.',storyNotFound:'História não encontrada.',noParagraphs:'Ainda não há parágrafos. Sê o primeiro a continuar esta história.',words:'palavras',onlyCreatorFinish:'Só o criador pode terminar a história.',onlyCreatorDelete:'Só o criador pode apagar a história.',deleteStoryConfirm:'Apagar esta história?',deleteParagraphConfirm:'Apagar este parágrafo?',deleteParagraphDenied:'Só podes apagar o teu parágrafo.',
  tutorialKicker:'Tutorial rápido',tutorialWelcomeTitle:'Bem-vindo',tutorialWelcomeText:'Este site permite que vários autores criem uma história em conjunto.',tutorialStoriesTitle:'Histórias',tutorialStoriesText:'Abre “Histórias” para ler, pesquisar, entrar ou continuar uma história.',tutorialWritingTitle:'Escrita',tutorialWritingText:'Dentro de uma história podes adicionar parágrafo, imagens, reações e comentários.',tutorialSettingsTitle:'Definições',tutorialSettingsText:'Atualiza perfil, email e palavra-passe nas Definições. O chat fica no canto da página da história.',skip:'Saltar',next:'Seguinte',finish:'Concluir'
 },
 ru:{
  appTitle:'Совместные истории',tagline:'пишите вместе',home:'Главная',stories:'Истории',create:'Создать',settings:'Настройки',login:'Вход',register:'Регистрация',exit:'Выйти',start:'Начать',theme:'Тема',language:'Язык',
  heroKicker:'Современная студия историй',heroTitle:'Создавайте истории вместе',heroText:'Добро пожаловать, {name}. Начните новую историю, продолжите идею другого автора или читайте завершённые работы.',createStory:'Создать историю',browseStories:'Смотреть истории',readContinue:'Читать и продолжать',readContinueText:'Открывайте доступные истории и добавляйте свой фрагмент.',startStory:'Начать историю',startStoryText:'Добавьте название, жанр, обложку и короткое описание.',yourProfile:'Ваш профиль',yourProfileText:'Измените аватар, почту, пароль и предпочтения.',recentStories:'Недавние истории',seeAll:'Смотреть все',noStories:'Историй пока нет. Создайте первую.',
  welcomeBack:'С возвращением',signInHelp:'Войдите по имени или почте.',nameOrEmail:'Имя или почта',password:'Пароль',noAccount:'Нет аккаунта?',createOne:'Создать',wrongLogin:'Неверное имя/почта или пароль.',
  createAccount:'Создать аккаунт',createAccountText:'Начните писать истории с другими авторами.',name:'Имя',email:'Почта',confirmPassword:'Подтвердите пароль',dateOfBirth:'Дата рождения',ageHelp:'Чтобы пользоваться сайтом, вам должно быть не меньше 14 лет.',invalidBirthDate:'Укажите корректную дату рождения.',ageRestricted:'Для создания аккаунта и входа на сайт вам должно быть не меньше 14 лет.',alreadyAccount:'Уже есть аккаунт?',fillRequired:'Заполните все обязательные поля.',passwordsDoNotMatch:'Пароли не совпадают.',emailUsed:'Эта почта уже используется.',
  createPageTitle:'Создать историю',createPageText:'Пишите просто: ясной идеи достаточно, чтобы другие смогли присоединиться.',title:'Название',genre:'Жанр',description:'Описание',descriptionPlaceholder:'О чём эта история?',createAndOpen:'Создать и открыть',coverImage:'Обложка',coverAdd:'Нажмите, чтобы добавить обложку',coverHelp:'Обложка делает историю похожей на настоящую книгу.',titleRequired:'Название обязательно.',coverPreview:'Предпросмотр обложки',
  storiesTitle:'Истории',storiesSubtitle:'Найдите историю и продолжите её.',newStory:'Новая история',searchPlaceholder:'Поиск по названию или описанию',allGenres:'Все жанры',available:'Доступные',completed:'Завершённые',nothingFound:'Ничего не найдено.',noDescription:'Без описания',paragraphs:'абзацев',writers:'авторов',open:'Открыть',read:'Читать',story:'История',
  settingsTitle:'Настройки',settingsSubtitle:'Управляйте профилем и безопасностью аккаунта.',profile:'Профиль',bio:'О себе',favouriteGenres:'Любимые жанры',prefsPlaceholder:'Драма, Фэнтези',saveProfile:'Сохранить профиль',passwordSection:'Пароль',currentPassword:'Текущий пароль',newPassword:'Новый пароль',confirmNewPassword:'Подтвердите новый пароль',changePassword:'Изменить пароль',nameEmailRequired:'Имя и почта обязательны.',profileUpdated:'Профиль обновлён.',currentPasswordWrong:'Текущий пароль неверный.',newPasswordShort:'Новый пароль должен быть минимум 6 символов.',newPasswordsMismatch:'Новые пароли не совпадают.',passwordChanged:'Пароль изменён.',
  backToStories:'Назад к историям',continueStory:'Продолжить историю',yourParagraph:'Ваш абзац',paragraphPlaceholder:'Напишите следующий фрагмент...',addImages:'Добавить изображения',publishParagraph:'Опубликовать абзац',finishStory:'Завершить историю',deleteStory:'Удалить историю',delete:'Удалить',addComment:'Добавить комментарий',send:'Отправить',storyChat:'Чат истории',messagePlaceholder:'Сообщение',noMessages:'Сообщений пока нет.',storyNotFound:'История не найдена.',noParagraphs:'Абзацев пока нет. Будьте первым, кто продолжит историю.',words:'слов',onlyCreatorFinish:'Только создатель может завершить историю.',onlyCreatorDelete:'Только создатель может удалить историю.',deleteStoryConfirm:'Удалить эту историю?',deleteParagraphConfirm:'Удалить этот абзац?',deleteParagraphDenied:'Вы можете удалить только свой абзац.',
  tutorialKicker:'Короткий туториал',tutorialWelcomeTitle:'Добро пожаловать',tutorialWelcomeText:'На этом сайте несколько авторов могут вместе создать одну историю.',tutorialStoriesTitle:'Истории',tutorialStoriesText:'Откройте «Истории», чтобы читать, искать, присоединяться или продолжать историю.',tutorialWritingTitle:'Написание',tutorialWritingText:'Внутри истории можно добавить абзац, изображения, реакции и комментарии.',tutorialSettingsTitle:'Настройки',tutorialSettingsText:'В настройках можно изменить профиль, почту и пароль. Чат всегда находится в углу страницы истории.',skip:'Пропустить',next:'Далее',finish:'Готово'
 },
 es:{
  appTitle:'Historias Colaborativas',tagline:'escribir juntos',home:'Inicio',stories:'Historias',create:'Crear',settings:'Ajustes',login:'Entrar',register:'Registro',exit:'Salir',start:'Empezar',theme:'Tema',language:'Idioma',
  heroKicker:'Estudio moderno de historias',heroTitle:'Crea historias en equipo',heroText:'Bienvenido, {name}. Empieza una historia, continúa la idea de otro autor o lee obras terminadas.',createStory:'Crear historia',browseStories:'Ver historias',readContinue:'Leer y continuar',readContinueText:'Abre historias disponibles y añade tu fragmento.',startStory:'Empezar historia',startStoryText:'Añade título, género, portada y una premisa breve.',yourProfile:'Tu perfil',yourProfileText:'Cambia avatar, email, contraseña y preferencias.',recentStories:'Historias recientes',seeAll:'Ver todo',noStories:'Aún no hay historias. Crea la primera.',
  welcomeBack:'Bienvenido de nuevo',signInHelp:'Entra con tu nombre o email.',nameOrEmail:'Nombre o email',password:'Contraseña',noAccount:'¿No tienes cuenta?',createOne:'Crear una',wrongLogin:'Email/nombre o contraseña incorrectos.',
  createAccount:'Crear cuenta',createAccountText:'Empieza a escribir historias con otros autores.',name:'Nombre',email:'Email',confirmPassword:'Confirmar contraseña',dateOfBirth:'Fecha de nacimiento',ageHelp:'Debes tener al menos 14 años para usar este sitio.',invalidBirthDate:'Introduce una fecha de nacimiento válida.',ageRestricted:'Debes tener al menos 14 años para crear una cuenta y entrar en el sitio.',alreadyAccount:'¿Ya tienes cuenta?',fillRequired:'Rellena todos los campos obligatorios.',passwordsDoNotMatch:'Las contraseñas no coinciden.',emailUsed:'Este email ya está en uso.',
  createPageTitle:'Crear una historia',createPageText:'Hazlo simple: una premisa clara basta para que otros participen.',title:'Título',genre:'Género',description:'Descripción',descriptionPlaceholder:'¿De qué trata la historia?',createAndOpen:'Crear y abrir',coverImage:'Imagen de portada',coverAdd:'Haz clic para añadir portada',coverHelp:'La portada hace que la historia parezca un libro real.',titleRequired:'El título es obligatorio.',coverPreview:'Vista previa de la portada',
  storiesTitle:'Historias',storiesSubtitle:'Encuentra una historia y continúa escribiendo.',newStory:'Nueva historia',searchPlaceholder:'Buscar por título o descripción',allGenres:'Todos los géneros',available:'Disponibles',completed:'Terminadas',nothingFound:'No se encontró nada.',noDescription:'Sin descripción',paragraphs:'párrafos',writers:'autores',open:'Abrir',read:'Leer',story:'Historia',
  settingsTitle:'Ajustes',settingsSubtitle:'Gestiona tu perfil y la seguridad de la cuenta.',profile:'Perfil',bio:'Bio',favouriteGenres:'Géneros favoritos',prefsPlaceholder:'Drama, Fantasía',saveProfile:'Guardar perfil',passwordSection:'Contraseña',currentPassword:'Contraseña actual',newPassword:'Nueva contraseña',confirmNewPassword:'Confirmar nueva contraseña',changePassword:'Cambiar contraseña',nameEmailRequired:'Nombre y email son obligatorios.',profileUpdated:'Perfil actualizado.',currentPasswordWrong:'La contraseña actual es incorrecta.',newPasswordShort:'La nueva contraseña debe tener al menos 6 caracteres.',newPasswordsMismatch:'Las nuevas contraseñas no coinciden.',passwordChanged:'Contraseña cambiada.',
  backToStories:'Volver a historias',continueStory:'Continuar la historia',yourParagraph:'Tu párrafo',paragraphPlaceholder:'Escribe el siguiente fragmento...',addImages:'Añadir imágenes',publishParagraph:'Publicar párrafo',finishStory:'Terminar historia',deleteStory:'Eliminar historia',delete:'Eliminar',addComment:'Añadir comentario',send:'Enviar',storyChat:'Chat de la historia',messagePlaceholder:'Mensaje',noMessages:'Aún no hay mensajes.',storyNotFound:'Historia no encontrada.',noParagraphs:'Aún no hay párrafos. Sé el primero en continuar esta historia.',words:'palabras',onlyCreatorFinish:'Solo el creador puede terminar la historia.',onlyCreatorDelete:'Solo el creador puede eliminar la historia.',deleteStoryConfirm:'¿Eliminar esta historia?',deleteParagraphConfirm:'¿Eliminar este párrafo?',deleteParagraphDenied:'Solo puedes eliminar tu párrafo.',
  tutorialKicker:'Tutorial rápido',tutorialWelcomeTitle:'Bienvenido',tutorialWelcomeText:'Este sitio permite que varios autores creen una historia juntos.',tutorialStoriesTitle:'Historias',tutorialStoriesText:'Abre “Historias” para leer, buscar, unirte o continuar una historia.',tutorialWritingTitle:'Escritura',tutorialWritingText:'Dentro de una historia puedes añadir párrafos, imágenes, reacciones y comentarios.',tutorialSettingsTitle:'Ajustes',tutorialSettingsText:'Actualiza tu perfil, email y contraseña en Ajustes. El chat siempre está en la esquina de la página de historia.',skip:'Saltar',next:'Siguiente',finish:'Finalizar'
 }
};

Object.assign(I18N,{
 fr:{...I18N.en,appTitle:'Histoires Collaboratives',tagline:'écrire ensemble',home:'Accueil',stories:'Histoires',create:'Créer',settings:'Paramètres',login:'Connexion',register:'Inscription',exit:'Sortir',start:'Commencer',theme:'Thème',language:'Langue',heroKicker:'Studio moderne d’histoires',heroTitle:'Créez des histoires ensemble',heroText:'Bienvenue, {name}. Lancez une histoire, continuez l’idée d’un autre auteur ou lisez des œuvres terminées.',createStory:'Créer une histoire',browseStories:'Voir les histoires',readContinue:'Lire et continuer',readContinueText:'Ouvrez une histoire disponible et ajoutez votre fragment.',startStory:'Commencer une histoire',startStoryText:'Ajoutez un titre, un genre, une couverture et une courte idée.',yourProfile:'Votre profil',yourProfileText:'Modifiez avatar, email, mot de passe et préférences.',recentStories:'Histoires récentes',seeAll:'Tout voir',noStories:'Aucune histoire pour le moment. Créez la première.',welcomeBack:'Bon retour',signInHelp:'Connectez-vous avec votre nom ou email.',nameOrEmail:'Nom ou email',password:'Mot de passe',noAccount:'Pas de compte ?',createOne:'Créer un compte',wrongLogin:'Nom/email ou mot de passe incorrect.',createAccount:'Créer un compte',createAccountText:'Commencez à écrire avec d’autres auteurs.',name:'Nom',email:'Email',confirmPassword:'Confirmer le mot de passe',dateOfBirth:'Date de naissance',ageHelp:'Vous devez avoir au moins 14 ans pour utiliser ce site.',invalidBirthDate:'Indiquez une date de naissance valide.',ageRestricted:'Vous devez avoir au moins 14 ans pour créer un compte et entrer sur le site.',alreadyAccount:'Déjà un compte ?',fillRequired:'Remplissez tous les champs obligatoires.',passwordsDoNotMatch:'Les mots de passe ne correspondent pas.',emailUsed:'Cet email est déjà utilisé.',createPageTitle:'Créer une histoire',createPageText:'Restez simple : une idée claire suffit pour inviter les autres.',title:'Titre',genre:'Genre',description:'Description',descriptionPlaceholder:'De quoi parle l’histoire ?',createAndOpen:'Créer et ouvrir',coverImage:'Image de couverture',coverAdd:'Cliquez pour ajouter une couverture',coverHelp:'La couverture donne à l’histoire l’allure d’un vrai livre.',titleRequired:'Le titre est obligatoire.',coverPreview:'Aperçu de la couverture',storiesTitle:'Histoires',storiesSubtitle:'Trouvez une histoire et continuez à écrire.',newStory:'Nouvelle histoire',searchPlaceholder:'Rechercher par titre ou description',allGenres:'Tous les genres',available:'Disponibles',completed:'Terminées',nothingFound:'Rien trouvé.',noDescription:'Aucune description',paragraphs:'paragraphes',writers:'auteurs',open:'Ouvrir',read:'Lire',story:'Histoire',settingsTitle:'Paramètres',settingsSubtitle:'Gérez votre profil et la sécurité du compte.',profile:'Profil',bio:'Bio',favouriteGenres:'Genres favoris',saveProfile:'Enregistrer le profil',passwordSection:'Mot de passe',currentPassword:'Mot de passe actuel',newPassword:'Nouveau mot de passe',confirmNewPassword:'Confirmer le nouveau mot de passe',changePassword:'Changer le mot de passe',profileUpdated:'Profil mis à jour.',passwordChanged:'Mot de passe modifié.',backToStories:'Retour aux histoires',continueStory:'Continuer l’histoire',yourParagraph:'Votre paragraphe',paragraphPlaceholder:'Écrivez le prochain fragment...',addImages:'Ajouter des images',publishParagraph:'Publier le paragraphe',finishStory:'Terminer l’histoire',deleteStory:'Supprimer l’histoire',delete:'Supprimer',addComment:'Ajouter un commentaire',send:'Envoyer',storyChat:'Chat de l’histoire',messagePlaceholder:'Message',noMessages:'Aucun message pour le moment.',storyNotFound:'Histoire introuvable.',noParagraphs:'Aucun paragraphe pour le moment. Soyez le premier à continuer.',words:'mots',skip:'Passer',next:'Suivant',finish:'Terminer'},
 de:{...I18N.en,appTitle:'Gemeinsame Geschichten',tagline:'zusammen schreiben',home:'Startseite',stories:'Geschichten',create:'Erstellen',settings:'Einstellungen',login:'Anmelden',register:'Registrieren',exit:'Abmelden',start:'Starten',theme:'Design',language:'Sprache',heroKicker:'Modernes Geschichtenstudio',heroTitle:'Erstellt Geschichten zusammen',heroText:'Willkommen, {name}. Starte eine neue Geschichte, führe eine Idee fort oder lies fertige Werke.',createStory:'Geschichte erstellen',browseStories:'Geschichten ansehen',readContinue:'Lesen und fortsetzen',readContinueText:'Öffne verfügbare Geschichten und füge deinen Abschnitt hinzu.',startStory:'Geschichte starten',startStoryText:'Füge Titel, Genre, Cover und eine kurze Idee hinzu.',yourProfile:'Dein Profil',yourProfileText:'Ändere Avatar, E-Mail, Passwort und Vorlieben.',recentStories:'Neueste Geschichten',seeAll:'Alle ansehen',noStories:'Noch keine Geschichten. Erstelle die erste.',welcomeBack:'Willkommen zurück',signInHelp:'Melde dich mit Name oder E-Mail an.',nameOrEmail:'Name oder E-Mail',password:'Passwort',noAccount:'Kein Konto?',createOne:'Konto erstellen',wrongLogin:'Name/E-Mail oder Passwort falsch.',createAccount:'Konto erstellen',createAccountText:'Schreibe Geschichten mit anderen Autoren.',name:'Name',email:'E-Mail',confirmPassword:'Passwort bestätigen',dateOfBirth:'Geburtsdatum',ageHelp:'Du musst mindestens 14 Jahre alt sein, um diese Website zu nutzen.',invalidBirthDate:'Gib ein gültiges Geburtsdatum ein.',ageRestricted:'Du musst mindestens 14 Jahre alt sein, um ein Konto zu erstellen und die Website zu betreten.',alreadyAccount:'Schon ein Konto?',fillRequired:'Fülle alle Pflichtfelder aus.',passwordsDoNotMatch:'Passwörter stimmen nicht überein.',emailUsed:'Diese E-Mail wird bereits verwendet.',createPageTitle:'Geschichte erstellen',createPageText:'Halte es einfach: Eine klare Idee reicht aus.',title:'Titel',genre:'Genre',description:'Beschreibung',descriptionPlaceholder:'Worum geht es in der Geschichte?',createAndOpen:'Erstellen und öffnen',coverImage:'Titelbild',coverAdd:'Klicke, um ein Cover hinzuzufügen',coverHelp:'Das Cover lässt die Geschichte wie ein echtes Buch wirken.',titleRequired:'Titel ist erforderlich.',coverPreview:'Cover-Vorschau',storiesTitle:'Geschichten',storiesSubtitle:'Finde eine Geschichte und schreibe weiter.',newStory:'Neue Geschichte',searchPlaceholder:'Nach Titel oder Beschreibung suchen',allGenres:'Alle Genres',available:'Verfügbar',completed:'Abgeschlossen',nothingFound:'Nichts gefunden.',noDescription:'Keine Beschreibung',paragraphs:'Absätze',writers:'Autoren',open:'Öffnen',read:'Lesen',story:'Geschichte',settingsTitle:'Einstellungen',settingsSubtitle:'Profil und Kontosicherheit verwalten.',profile:'Profil',bio:'Bio',favouriteGenres:'Lieblingsgenres',saveProfile:'Profil speichern',passwordSection:'Passwort',currentPassword:'Aktuelles Passwort',newPassword:'Neues Passwort',confirmNewPassword:'Neues Passwort bestätigen',changePassword:'Passwort ändern',profileUpdated:'Profil aktualisiert.',passwordChanged:'Passwort geändert.',backToStories:'Zurück zu Geschichten',continueStory:'Geschichte fortsetzen',yourParagraph:'Dein Absatz',paragraphPlaceholder:'Schreibe den nächsten Abschnitt...',addImages:'Bilder hinzufügen',publishParagraph:'Absatz veröffentlichen',finishStory:'Geschichte beenden',deleteStory:'Geschichte löschen',delete:'Löschen',addComment:'Kommentar hinzufügen',send:'Senden',storyChat:'Geschichtenchat',messagePlaceholder:'Nachricht',noMessages:'Noch keine Nachrichten.',storyNotFound:'Geschichte nicht gefunden.',noParagraphs:'Noch keine Absätze. Sei der Erste.',words:'Wörter',skip:'Überspringen',next:'Weiter',finish:'Fertig'},
 it:{...I18N.en,appTitle:'Storie Collaborative',tagline:'scrivere insieme',home:'Home',stories:'Storie',create:'Crea',settings:'Impostazioni',login:'Accedi',register:'Registrati',exit:'Esci',start:'Inizia',theme:'Tema',language:'Lingua',heroKicker:'Studio moderno di storie',heroTitle:'Create storie insieme',heroText:'Benvenuto, {name}. Inizia una nuova storia, continua l’idea di un altro autore o leggi opere finite.',createStory:'Crea storia',browseStories:'Vedi storie',readContinue:'Leggi e continua',readContinueText:'Apri storie disponibili e aggiungi il tuo frammento.',startStory:'Inizia una storia',startStoryText:'Aggiungi titolo, genere, copertina e una breve premessa.',yourProfile:'Il tuo profilo',yourProfileText:'Cambia avatar, email, password e preferenze.',recentStories:'Storie recenti',seeAll:'Vedi tutto',noStories:'Non ci sono ancora storie. Crea la prima.',welcomeBack:'Bentornato',signInHelp:'Accedi con nome o email.',nameOrEmail:'Nome o email',password:'Password',noAccount:'Non hai un account?',createOne:'Creane uno',wrongLogin:'Nome/email o password errati.',createAccount:'Crea account',createAccountText:'Inizia a scrivere con altri autori.',name:'Nome',email:'Email',confirmPassword:'Conferma password',dateOfBirth:'Data di nascita',ageHelp:'Devi avere almeno 14 anni per usare questo sito.',invalidBirthDate:'Inserisci una data di nascita valida.',ageRestricted:'Devi avere almeno 14 anni per creare un account ed entrare nel sito.',alreadyAccount:'Hai già un account?',fillRequired:'Compila tutti i campi obbligatori.',passwordsDoNotMatch:'Le password non coincidono.',emailUsed:'Questa email è già usata.',createPageTitle:'Crea una storia',createPageText:'Mantieni tutto semplice: basta una premessa chiara.',title:'Titolo',genre:'Genere',description:'Descrizione',descriptionPlaceholder:'Di cosa parla la storia?',createAndOpen:'Crea e apri',coverImage:'Immagine di copertina',coverAdd:'Clicca per aggiungere una copertina',coverHelp:'La copertina fa sembrare la storia un vero libro.',titleRequired:'Il titolo è obbligatorio.',coverPreview:'Anteprima copertina',storiesTitle:'Storie',storiesSubtitle:'Trova una storia e continua a scrivere.',newStory:'Nuova storia',searchPlaceholder:'Cerca per titolo o descrizione',allGenres:'Tutti i generi',available:'Disponibili',completed:'Completate',nothingFound:'Nessun risultato.',noDescription:'Nessuna descrizione',paragraphs:'paragrafi',writers:'autori',open:'Apri',read:'Leggi',story:'Storia',settingsTitle:'Impostazioni',settingsSubtitle:'Gestisci profilo e sicurezza.',profile:'Profilo',bio:'Bio',favouriteGenres:'Generi preferiti',saveProfile:'Salva profilo',passwordSection:'Password',currentPassword:'Password attuale',newPassword:'Nuova password',confirmNewPassword:'Conferma nuova password',changePassword:'Cambia password',profileUpdated:'Profilo aggiornato.',passwordChanged:'Password cambiata.',backToStories:'Torna alle storie',continueStory:'Continua la storia',yourParagraph:'Il tuo paragrafo',paragraphPlaceholder:'Scrivi il prossimo frammento...',addImages:'Aggiungi immagini',publishParagraph:'Pubblica paragrafo',finishStory:'Termina storia',deleteStory:'Elimina storia',delete:'Elimina',addComment:'Aggiungi commento',send:'Invia',storyChat:'Chat della storia',messagePlaceholder:'Messaggio',noMessages:'Ancora nessun messaggio.',storyNotFound:'Storia non trovata.',noParagraphs:'Ancora nessun paragrafo. Sii il primo.',words:'parole',skip:'Salta',next:'Avanti',finish:'Fine'},
 da:{...I18N.en,appTitle:'Samarbejdshistorier',tagline:'skriv sammen',home:'Hjem',stories:'Historier',create:'Opret',settings:'Indstillinger',login:'Log ind',register:'Registrer',exit:'Log ud',start:'Start',theme:'Tema',language:'Sprog',heroKicker:'Moderne historiestudie',heroTitle:'Skab historier sammen',heroText:'Velkommen, {name}. Start en ny historie, fortsæt en anden forfatters idé, eller læs færdige værker.',createStory:'Opret historie',browseStories:'Se historier',readContinue:'Læs og fortsæt',startStory:'Start en historie',yourProfile:'Din profil',recentStories:'Seneste historier',seeAll:'Se alle',noStories:'Ingen historier endnu. Opret den første.',welcomeBack:'Velkommen tilbage',nameOrEmail:'Navn eller email',password:'Adgangskode',createAccount:'Opret konto',name:'Navn',email:'Email',confirmPassword:'Bekræft adgangskode',dateOfBirth:'Fødselsdato',ageHelp:'Du skal være mindst 14 år for at bruge siden.',invalidBirthDate:'Indtast en gyldig fødselsdato.',ageRestricted:'Du skal være mindst 14 år for at oprette en konto og komme ind på siden.',title:'Titel',genre:'Genre',description:'Beskrivelse',createAndOpen:'Opret og åbn',coverImage:'Forsidebillede',storiesTitle:'Historier',storiesSubtitle:'Find en historie og skriv videre.',newStory:'Ny historie',allGenres:'Alle genrer',available:'Tilgængelige',completed:'Færdige',nothingFound:'Intet fundet.',paragraphs:'afsnit',writers:'forfattere',open:'Åbn',read:'Læs',settingsTitle:'Indstillinger',profile:'Profil',favouriteGenres:'Favoritgenrer',saveProfile:'Gem profil',passwordSection:'Adgangskode',currentPassword:'Nuværende adgangskode',newPassword:'Ny adgangskode',changePassword:'Skift adgangskode',backToStories:'Tilbage til historier',continueStory:'Fortsæt historien',yourParagraph:'Dit afsnit',addImages:'Tilføj billeder',publishParagraph:'Udgiv afsnit',finishStory:'Afslut historie',deleteStory:'Slet historie',delete:'Slet',addComment:'Tilføj kommentar',send:'Send',storyChat:'Historiechat',messagePlaceholder:'Besked',words:'ord',skip:'Spring over',next:'Næste',finish:'Afslut'},
 fi:{...I18N.en,appTitle:'Yhteiset tarinat',tagline:'kirjoitetaan yhdessä',home:'Etusivu',stories:'Tarinat',create:'Luo',settings:'Asetukset',login:'Kirjaudu',register:'Rekisteröidy',exit:'Poistu',start:'Aloita',theme:'Teema',language:'Kieli',heroKicker:'Moderni tarinastudio',heroTitle:'Luo tarinoita yhdessä',heroText:'Tervetuloa, {name}. Aloita uusi tarina, jatka toisen ideaa tai lue valmiita teoksia.',createStory:'Luo tarina',browseStories:'Selaa tarinoita',readContinue:'Lue ja jatka',startStory:'Aloita tarina',yourProfile:'Profiilisi',recentStories:'Viimeisimmät tarinat',seeAll:'Näytä kaikki',noStories:'Tarinoita ei vielä ole. Luo ensimmäinen.',welcomeBack:'Tervetuloa takaisin',nameOrEmail:'Nimi tai sähköposti',password:'Salasana',createAccount:'Luo tili',name:'Nimi',email:'Sähköposti',confirmPassword:'Vahvista salasana',dateOfBirth:'Syntymäaika',ageHelp:'Sinun on oltava vähintään 14-vuotias käyttääksesi tätä sivustoa.',invalidBirthDate:'Anna kelvollinen syntymäaika.',ageRestricted:'Sinun on oltava vähintään 14-vuotias luodaksesi tilin ja päästäksesi sivustolle.',title:'Otsikko',genre:'Laji',description:'Kuvaus',createAndOpen:'Luo ja avaa',coverImage:'Kansikuva',storiesTitle:'Tarinat',storiesSubtitle:'Etsi tarina ja jatka kirjoittamista.',newStory:'Uusi tarina',allGenres:'Kaikki lajit',available:'Saatavilla',completed:'Valmiit',nothingFound:'Ei tuloksia.',paragraphs:'kappaletta',writers:'kirjoittajaa',open:'Avaa',read:'Lue',settingsTitle:'Asetukset',profile:'Profiili',favouriteGenres:'Suosikkilajit',saveProfile:'Tallenna profiili',passwordSection:'Salasana',currentPassword:'Nykyinen salasana',newPassword:'Uusi salasana',changePassword:'Vaihda salasana',backToStories:'Takaisin tarinoihin',continueStory:'Jatka tarinaa',yourParagraph:'Oma kappaleesi',addImages:'Lisää kuvia',publishParagraph:'Julkaise kappale',finishStory:'Päätä tarina',deleteStory:'Poista tarina',delete:'Poista',addComment:'Lisää kommentti',send:'Lähetä',storyChat:'Tarinachatti',messagePlaceholder:'Viesti',words:'sanaa',skip:'Ohita',next:'Seuraava',finish:'Valmis'},
 el:{...I18N.en,appTitle:'Συνεργατικές Ιστορίες',tagline:'γράφουμε μαζί',home:'Αρχική',stories:'Ιστορίες',create:'Δημιουργία',settings:'Ρυθμίσεις',login:'Σύνδεση',register:'Εγγραφή',exit:'Έξοδος',start:'Έναρξη',theme:'Θέμα',language:'Γλώσσα',heroKicker:'Σύγχρονο στούντιο ιστοριών',heroTitle:'Δημιουργήστε ιστορίες μαζί',heroText:'Καλώς ήρθες, {name}. Ξεκίνα μια νέα ιστορία, συνέχισε μια ιδέα ή διάβασε ολοκληρωμένα έργα.',createStory:'Δημιουργία ιστορίας',browseStories:'Προβολή ιστοριών',readContinue:'Διάβασε και συνέχισε',startStory:'Ξεκίνα ιστορία',yourProfile:'Το προφίλ σου',recentStories:'Πρόσφατες ιστορίες',seeAll:'Προβολή όλων',noStories:'Δεν υπάρχουν ιστορίες ακόμα. Δημιούργησε την πρώτη.',welcomeBack:'Καλώς ήρθες ξανά',nameOrEmail:'Όνομα ή email',password:'Κωδικός',createAccount:'Δημιουργία λογαριασμού',name:'Όνομα',email:'Email',confirmPassword:'Επιβεβαίωση κωδικού',dateOfBirth:'Ημερομηνία γέννησης',ageHelp:'Πρέπει να είσαι τουλάχιστον 14 ετών για να χρησιμοποιήσεις τον ιστότοπο.',invalidBirthDate:'Πληκτρολόγησε έγκυρη ημερομηνία γέννησης.',ageRestricted:'Πρέπει να είσαι τουλάχιστον 14 ετών για να δημιουργήσεις λογαριασμό και να μπεις στον ιστότοπο.',title:'Τίτλος',genre:'Είδος',description:'Περιγραφή',createAndOpen:'Δημιουργία και άνοιγμα',coverImage:'Εικόνα εξωφύλλου',storiesTitle:'Ιστορίες',storiesSubtitle:'Βρες μια ιστορία και συνέχισε τη γραφή.',newStory:'Νέα ιστορία',allGenres:'Όλα τα είδη',available:'Διαθέσιμες',completed:'Ολοκληρωμένες',nothingFound:'Δεν βρέθηκε τίποτα.',paragraphs:'παράγραφοι',writers:'συγγραφείς',open:'Άνοιγμα',read:'Ανάγνωση',settingsTitle:'Ρυθμίσεις',profile:'Προφίλ',favouriteGenres:'Αγαπημένα είδη',saveProfile:'Αποθήκευση προφίλ',passwordSection:'Κωδικός',currentPassword:'Τρέχων κωδικός',newPassword:'Νέος κωδικός',changePassword:'Αλλαγή κωδικού',backToStories:'Πίσω στις ιστορίες',continueStory:'Συνέχισε την ιστορία',yourParagraph:'Η παράγραφός σου',addImages:'Προσθήκη εικόνων',publishParagraph:'Δημοσίευση παραγράφου',finishStory:'Ολοκλήρωση ιστορίας',deleteStory:'Διαγραφή ιστορίας',delete:'Διαγραφή',addComment:'Προσθήκη σχολίου',send:'Αποστολή',storyChat:'Συνομιλία ιστορίας',messagePlaceholder:'Μήνυμα',words:'λέξεις',skip:'Παράλειψη',next:'Επόμενο',finish:'Τέλος'},
 ja:{...I18N.en,appTitle:'共同ストーリー',tagline:'一緒に書く',home:'ホーム',stories:'ストーリー',create:'作成',settings:'設定',login:'ログイン',register:'登録',exit:'ログアウト',start:'開始',theme:'テーマ',language:'言語',heroKicker:'モダンな物語スタジオ',heroTitle:'一緒に物語を作ろう',heroText:'ようこそ、{name}。新しい物語を始めたり、他の作者のアイデアを続けたり、完成作品を読めます。',createStory:'ストーリーを作成',browseStories:'ストーリーを見る',readContinue:'読んで続ける',startStory:'物語を始める',yourProfile:'プロフィール',recentStories:'最近のストーリー',seeAll:'すべて見る',noStories:'まだストーリーがありません。最初の物語を作成しましょう。',welcomeBack:'おかえりなさい',nameOrEmail:'名前またはメール',password:'パスワード',createAccount:'アカウント作成',name:'名前',email:'メール',confirmPassword:'パスワード確認',dateOfBirth:'生年月日',ageHelp:'このサイトを利用するには14歳以上である必要があります。',invalidBirthDate:'有効な生年月日を入力してください。',ageRestricted:'アカウントを作成してサイトに入るには14歳以上である必要があります。',title:'タイトル',genre:'ジャンル',description:'説明',createAndOpen:'作成して開く',coverImage:'カバー画像',storiesTitle:'ストーリー',storiesSubtitle:'物語を見つけて続きを書きましょう。',newStory:'新しいストーリー',allGenres:'すべてのジャンル',available:'募集中',completed:'完了',nothingFound:'見つかりません。',paragraphs:'段落',writers:'作者',open:'開く',read:'読む',settingsTitle:'設定',profile:'プロフィール',favouriteGenres:'好きなジャンル',saveProfile:'保存',passwordSection:'パスワード',currentPassword:'現在のパスワード',newPassword:'新しいパスワード',changePassword:'パスワード変更',backToStories:'ストーリーへ戻る',continueStory:'物語を続ける',yourParagraph:'あなたの段落',addImages:'画像を追加',publishParagraph:'段落を公開',finishStory:'物語を終了',deleteStory:'物語を削除',delete:'削除',addComment:'コメントを追加',send:'送信',storyChat:'ストーリーチャット',messagePlaceholder:'メッセージ',words:'語',skip:'スキップ',next:'次へ',finish:'完了'},
 zh:{...I18N.en,appTitle:'协作故事',tagline:'一起写作',home:'首页',stories:'故事',create:'创建',settings:'设置',login:'登录',register:'注册',exit:'退出',start:'开始',theme:'主题',language:'语言',heroKicker:'现代故事工作室',heroTitle:'一起创作故事',heroText:'欢迎，{name}。开始新故事，继续其他作者的想法，或阅读已完成作品。',createStory:'创建故事',browseStories:'浏览故事',readContinue:'阅读并继续',startStory:'开始故事',yourProfile:'你的资料',recentStories:'最近的故事',seeAll:'查看全部',noStories:'还没有故事。创建第一个吧。',welcomeBack:'欢迎回来',nameOrEmail:'姓名或邮箱',password:'密码',createAccount:'创建账号',name:'姓名',email:'邮箱',confirmPassword:'确认密码',dateOfBirth:'出生日期',ageHelp:'你必须年满 14 岁才能使用本站。',invalidBirthDate:'请输入有效的出生日期。',ageRestricted:'你必须年满 14 岁才能创建账号并进入本站。',title:'标题',genre:'类型',description:'描述',createAndOpen:'创建并打开',coverImage:'封面图片',storiesTitle:'故事',storiesSubtitle:'寻找故事并继续写作。',newStory:'新故事',allGenres:'所有类型',available:'可参与',completed:'已完成',nothingFound:'未找到结果。',paragraphs:'段落',writers:'作者',open:'打开',read:'阅读',settingsTitle:'设置',profile:'资料',favouriteGenres:'喜欢的类型',saveProfile:'保存资料',passwordSection:'密码',currentPassword:'当前密码',newPassword:'新密码',changePassword:'修改密码',backToStories:'返回故事',continueStory:'继续故事',yourParagraph:'你的段落',addImages:'添加图片',publishParagraph:'发布段落',finishStory:'结束故事',deleteStory:'删除故事',delete:'删除',addComment:'添加评论',send:'发送',storyChat:'故事聊天',messagePlaceholder:'消息',words:'字',skip:'跳过',next:'下一步',finish:'完成'},
 ar:{...I18N.en,appTitle:'قصص تعاونية',tagline:'اكتبوا معًا',home:'الرئيسية',stories:'القصص',create:'إنشاء',settings:'الإعدادات',login:'تسجيل الدخول',register:'تسجيل',exit:'خروج',start:'ابدأ',theme:'السمة',language:'اللغة',heroKicker:'استوديو قصص حديث',heroTitle:'أنشئوا قصصًا معًا',heroText:'مرحبًا، {name}. ابدأ قصة جديدة أو أكمل فكرة كاتب آخر أو اقرأ الأعمال المكتملة.',createStory:'إنشاء قصة',browseStories:'تصفح القصص',readContinue:'اقرأ وتابع',startStory:'ابدأ قصة',yourProfile:'ملفك الشخصي',recentStories:'القصص الحديثة',seeAll:'عرض الكل',noStories:'لا توجد قصص بعد. أنشئ الأولى.',welcomeBack:'مرحبًا بعودتك',nameOrEmail:'الاسم أو البريد',password:'كلمة المرور',createAccount:'إنشاء حساب',name:'الاسم',email:'البريد الإلكتروني',confirmPassword:'تأكيد كلمة المرور',dateOfBirth:'تاريخ الميلاد',ageHelp:'يجب أن يكون عمرك 14 عامًا على الأقل لاستخدام هذا الموقع.',invalidBirthDate:'أدخل تاريخ ميلاد صالحًا.',ageRestricted:'يجب أن يكون عمرك 14 عامًا على الأقل لإنشاء حساب والدخول إلى الموقع.',title:'العنوان',genre:'النوع',description:'الوصف',createAndOpen:'إنشاء وفتح',coverImage:'صورة الغلاف',storiesTitle:'القصص',storiesSubtitle:'ابحث عن قصة وتابع الكتابة.',newStory:'قصة جديدة',allGenres:'كل الأنواع',available:'متاحة',completed:'مكتملة',nothingFound:'لم يتم العثور على شيء.',paragraphs:'فقرات',writers:'كتّاب',open:'فتح',read:'قراءة',settingsTitle:'الإعدادات',profile:'الملف الشخصي',favouriteGenres:'الأنواع المفضلة',saveProfile:'حفظ الملف',passwordSection:'كلمة المرور',currentPassword:'كلمة المرور الحالية',newPassword:'كلمة مرور جديدة',changePassword:'تغيير كلمة المرور',backToStories:'العودة إلى القصص',continueStory:'تابع القصة',yourParagraph:'فقرتك',addImages:'إضافة صور',publishParagraph:'نشر الفقرة',finishStory:'إنهاء القصة',deleteStory:'حذف القصة',delete:'حذف',addComment:'إضافة تعليق',send:'إرسال',storyChat:'دردشة القصة',messagePlaceholder:'رسالة',words:'كلمات',skip:'تخطي',next:'التالي',finish:'إنهاء'}
});

const qs=s=>document.querySelector(s);const qsa=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function lang(){return localStorage.getItem('lang')||'en'}
function setLang(l){localStorage.setItem('lang',I18N[l]?l:'en');document.documentElement.lang=lang();applyI18n();}
function t(k,vars={}){let s=(I18N[lang()]&&I18N[lang()][k])||I18N.en[k]||k;Object.entries(vars).forEach(([a,b])=>s=s.replaceAll('{'+a+'}',b));return s}
function applyI18n(){document.documentElement.lang=lang();qsa('[data-i18n]').forEach(el=>el.innerHTML=t(el.dataset.i18n,el.dataset.i18nName?{name:esc(el.dataset.i18nName)}:{}));qsa('[data-i18n-placeholder]').forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));qsa('[data-i18n-title]').forEach(el=>el.title=t(el.dataset.i18nTitle));qsa('[data-i18n-value]').forEach(el=>el.value=t(el.dataset.i18nValue));const lab=qs('#langLabel'), flag=qs('#langFlag');if(lab)lab.textContent=LANGS[lang()].label;if(flag)flag.innerHTML=flagIcon(lang());}
function users(){return read('registeredUsers',[])}function setUsers(v){write('registeredUsers',v)}
function currentUser(){return read('currentUser',null)}function setCurrentUser(u){u?write('currentUser',u):localStorage.removeItem('currentUser')}
function activeStories(){return read('activeStories',[])}function setActiveStories(v){write('activeStories',v)}
function completedStories(){return read('completedStories',[])}function setCompletedStories(v){write('completedStories',v)}
function allStories(){return [...activeStories().map(s=>({...s,status:'active'})),...completedStories().map(s=>({...s,status:'completed'}))]}
function saveStory(story){const key=story.status==='completed'?'completedStories':'activeStories';let list=read(key,[]);const i=list.findIndex(s=>String(s.id)===String(story.id));const clean={...story};delete clean.status;if(i>=0)list[i]=clean;else list.unshift(clean);write(key,list)}
function findStory(id){return allStories().find(s=>String(s.id)===String(id))}
function avatar(u,cls='avatar sm'){if(u?.avatar)return `<div class="${cls}"><img src="${u.avatar}" alt=""></div>`;return `<div class="${cls}">${esc((u?.username||u?.name||'?')[0]).toUpperCase()}</div>`}
function userName(id){return users().find(u=>String(u.id)===String(id))?.username||'Writer'}
function requireAuth(){if(!currentUser()){location.href='login.html';return null}return currentUser()}
function pageName(){return location.pathname.split('/').pop()||'index.html'}
function initTheme(){const theme=localStorage.getItem('theme')||'light';document.documentElement.classList.toggle('dark',theme==='dark')}initTheme();
function toggleTheme(){const dark=!document.documentElement.classList.contains('dark');document.documentElement.classList.toggle('dark',dark);localStorage.setItem('theme',dark?'dark':'light');}
function icon(name){return `<i class="bi bi-${name}" aria-hidden="true"></i>`}
function flagIcon(code){return `<span class="flag-icon flag-${code}" aria-hidden="true"></span>`}
function nav(){const u=currentUser();const p=pageName();const logged=`<a class="nav-link ${p==='index.html'?'active':''}" href="index.html">${icon('house-door')}<span>${t('home')}</span></a><a class="nav-link ${p==='stories.html'?'active':''}" href="stories.html">${icon('book')}<span>${t('stories')}</span></a><a class="nav-link ${p==='create.html'?'active':''}" href="create.html">${icon('pen')}<span>${t('create')}</span></a><a class="nav-link ${p==='settings.html'?'active':''}" href="settings.html">${icon('gear')}<span>${t('settings')}</span></a>`;const guest=`<a class="nav-link ${p==='login.html'?'active':''}" href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a><a class="nav-link ${p==='register.html'?'active':''}" href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;return `<header class="nav"><div class="container nav-inner"><a class="brand" href="index.html"><div class="brand-mark">${icon('book-half')}</div><div class="brand-name"><strong>${t('appTitle')}</strong><br><span class="muted small">${t('tagline')}</span></div></a><nav class="nav-links">${u?logged:guest}</nav><div class="nav-actions"><div class="lang-select"><button class="icon-btn lang-toggle" id="langBtn" title="${t('language')}"><span id="langFlag">${flagIcon(lang())}</span><span id="langLabel">${LANGS[lang()].label}</span><i class="bi bi-chevron-down"></i></button><div class="lang-menu hidden" id="langMenu">${Object.entries(LANGS).map(([k,v])=>`<button class="lang-option ${k===lang()?'active':''}" data-lang="${k}"><span>${flagIcon(k)}</span><strong>${v.label}</strong><span class="muted small">${v.name||''}</span></button>`).join('')}</div></div><button class="icon-btn" id="themeBtn" title="${t('theme')}">${icon('palette2')}</button>${u?`${avatar(u)}<button class="btn ghost" id="logoutBtn">${icon('box-arrow-right')}<span>${t('exit')}</span></button>`:`<a class="btn primary" href="register.html">${icon('stars')}<span>${t('start')}</span></a>`}</div></div></header>`}
function mountChrome(){document.body.insertAdjacentHTML('afterbegin',nav());qs('#themeBtn')?.addEventListener('click',toggleTheme);qs('#logoutBtn')?.addEventListener('click',()=>{setCurrentUser(null);location.href='login.html'});qs('#langBtn')?.addEventListener('click',()=>qs('#langMenu')?.classList.toggle('hidden'));qsa('[data-lang]').forEach(b=>b.addEventListener('click',()=>{setLang(b.dataset.lang);location.reload()}));document.addEventListener('click',e=>{if(!e.target.closest('.lang-select'))qs('#langMenu')?.classList.add('hidden')});}
function tutorial(){const u=currentUser();if(!u||localStorage.getItem('tutorialSeen')==='yes')return;const steps=[['tutorialWelcomeTitle','tutorialWelcomeText','book'],['tutorialStoriesTitle','tutorialStoriesText','book'],['tutorialWritingTitle','tutorialWritingText','pen'],['tutorialSettingsTitle','tutorialSettingsText','gear']];let i=0;const box=document.createElement('div');box.className='modal-backdrop';function render(){box.innerHTML=`<div class="modal panel"><div class="eyebrow"><i class="bi bi-${steps[i][2]}"></i> ${t('tutorialKicker')}</div><h2>${t(steps[i][0])}</h2><p class="muted">${t(steps[i][1])}</p><div class="tutorial-steps">${steps.map((_,n)=>`<span class="dot ${n===i?'active':''}"></span>`).join('')}</div><div class="row between"><button class="btn soft" id="skipTut">${t('skip')}</button><button class="btn primary" id="nextTut">${i===steps.length-1?t('finish'):t('next')}</button></div></div>`;box.querySelector('#skipTut').onclick=done;box.querySelector('#nextTut').onclick=()=>{i<steps.length-1?(i++,render()):done()}}function done(){localStorage.setItem('tutorialSeen','yes');box.remove()}render();document.body.appendChild(box)}
function seedDemo(){if(users().length)return;const demo={id:'demo',username:'Demo Writer',email:'demo@stories.local',password:'123456',avatar:'',bio:'',preferences:['Drama']};setUsers([demo]);setCurrentUser(demo);setActiveStories([{id:'sample1',title:'The Last Page',genre:'Mystery',description:'A small library hides a secret between its oldest shelves.',cover:'',creatorId:'demo',createdAt:Date.now(),participants:['demo'],paragraphs:[{id:uid(),authorId:'demo',text:'The bell above the library door rang once, although nobody had entered. Mara looked up from the counter and saw a bookmark lying on the floor, still warm as if it had just been pulled from a book.',images:[],createdAt:Date.now(),reactions:{heart:[],spark:[],idea:[]},comments:[]}],chat:[]}]);setCompletedStories([])}
function fileToData(file){return new Promise(res=>{if(!file)return res('');const r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(file)})}
function countWords(txt){return txt.trim()?txt.trim().split(/\s+/).length:0}
function getParam(k){return new URLSearchParams(location.search).get(k)}
document.addEventListener('DOMContentLoaded',()=>{mountChrome();applyI18n();tutorial()});


Object.assign(I18N.en,{
  settingsSubtitle:'Manage your profile, account security and visual theme.',
  themesTitle:'Theme studio',
  themesSubtitle:'Choose from many themes with live preview — including animated, anime, manga and writer-inspired styles.',
  themePreviewHint:'Preview works like Discord: click a card to apply it instantly.',
  themeApply:'Apply',
  themeActive:'Active',
  themeChanged:'Theme changed: {theme}.',
  animatedLabel:'Animated',
  staticLabel:'Static'
});
Object.assign(I18N.ru||{}, {
  settingsSubtitle:'Управляйте профилем, безопасностью аккаунта и внешним видом сайта.',
  themesTitle:'Студия тем',
  themesSubtitle:'Выберите одну из множества тем с живым предпросмотром — есть анимированные, аниме-, манга- и писательские стили.',
  themePreviewHint:'Предпросмотр работает как в Discord: нажмите на карточку, чтобы сразу применить тему.',
  themeApply:'Выбрать',
  themeActive:'Активна',
  themeChanged:'Тема изменена: {theme}.',
  animatedLabel:'Анимированная',
  staticLabel:'Статичная'
});
Object.assign(I18N.pt||{}, {
  settingsSubtitle:'Gere o perfil, a segurança da conta e o visual do site.',
  themesTitle:'Estúdio de temas',
  themesSubtitle:'Escolhe entre muitas opções com pré-visualização ao vivo — incluindo estilos animados, anime, manga e inspirados em escritores.',
  themePreviewHint:'A pré-visualização funciona como no Discord: clica num cartão para aplicar imediatamente.',
  themeApply:'Aplicar',
  themeActive:'Ativo',
  themeChanged:'Tema alterado: {theme}.',
  animatedLabel:'Animado',
  staticLabel:'Estático'
});

var THEME_LIBRARY={
  'paper-classic':{name:'Paper Classic',category:'Bookish',desc:'Warm paper, clear contrast and calm reading atmosphere.'},
  'library-gold':{name:'Library Gold',category:'Classic',desc:'Elegant library palette with golden details.'},
  'rose-quill':{name:'Rose Quill',category:'Soft',desc:'Soft rose paper for romantic and cozy stories.'},
  'forest-study':{name:'Forest Study',category:'Nature',desc:'Green study tones with a calm reading desk vibe.'},
  'sea-notes':{name:'Sea Notes',category:'Nature',desc:'Airy sea breeze palette with clean cards.'},
  'sakura-anime':{name:'Sakura Anime',category:'Anime',desc:'Petals, pastel light and a dreamy anime mood.',animated:true},
  'shonen-burst':{name:'Shonen Burst',category:'Anime',desc:'Dynamic action energy with bright accents.',animated:true},
  'manga-ink':{name:'Manga Ink',category:'Manga',desc:'High contrast ink look with halftone texture.'},
  'neon-tokyo':{name:'Neon Tokyo',category:'Anime',desc:'Night city glow with modern neon highlights.',animated:true},
  'fantasy-sky':{name:'Fantasy Sky',category:'Fantasy',desc:'Aurora tones for magical worlds and adventures.',animated:true},
  'poe-gothic':{name:'Poe Gothic',category:'Writer',desc:'Moody gothic palette inspired by literary classics.'},
  'woolf-bloom':{name:'Woolf Bloom',category:'Writer',desc:'Gentle floral tones inspired by quiet introspection.'},
  'pessoa-atlantic':{name:'Pessoa Atlantic',category:'Writer',desc:'Lisbon-blue tones for calm reflective writing.'},
  'dostoevsky-red':{name:'Dostoevsky Red',category:'Writer',desc:'Deep red accents for dramatic, intense stories.'},
  'tolstoy-estate':{name:'Tolstoy Estate',category:'Writer',desc:'Earthy estate palette with a noble book feel.'},
  'midnight-reader':{name:'Midnight Reader',category:'Dark',desc:'Dark reading mode with elegant contrast.'}
};
var THEME_ORDER=Object.keys(THEME_LIBRARY);
window.THEME_LIBRARY=THEME_LIBRARY;
window.THEME_ORDER=THEME_ORDER;
function currentTheme(){
  const legacy=localStorage.getItem('theme');
  const stored=localStorage.getItem('siteTheme') || (legacy==='dark'?'midnight-reader':legacy==='light'?'paper-classic':legacy) || 'paper-classic';
  return THEME_LIBRARY[stored]?stored:'paper-classic';
}
function setTheme(themeId){
  const id=THEME_LIBRARY[themeId]?themeId:'paper-classic';
  localStorage.setItem('siteTheme',id);
  localStorage.setItem('theme', id==='midnight-reader'?'dark':'light');
  document.documentElement.setAttribute('data-theme',id);
  document.documentElement.classList.toggle('dark',id==='midnight-reader');
  const btn=qs('#themeBtn');
  if(btn) btn.innerHTML=icon('palette2');
}
function initTheme(){
  if(typeof THEME_LIBRARY==='undefined' || !THEME_LIBRARY){
    const legacyTheme=localStorage.getItem('theme')||'light';
    document.documentElement.classList.toggle('dark',legacyTheme==='dark');
    return;
  }
  setTheme(currentTheme());
}
initTheme();
function toggleTheme(){
  if(pageName()==='settings.html'){
    qs('#themesSection')?.scrollIntoView({behavior:'smooth',block:'start'});
  }else{
    location.href='settings.html#themes';
  }
}
function nav(){
  const u=currentUser();
  const p=pageName();
  const logged=`<a class="nav-link ${p==='index.html'?'active':''}" href="index.html">${icon('house-door')}<span>${t('home')}</span></a><a class="nav-link ${p==='stories.html'?'active':''}" href="stories.html">${icon('book')}<span>${t('stories')}</span></a><a class="nav-link ${p==='create.html'?'active':''}" href="create.html">${icon('pen')}<span>${t('create')}</span></a><a class="nav-link ${p==='settings.html'?'active':''}" href="settings.html">${icon('gear')}<span>${t('settings')}</span></a>`;
  const guest=`<a class="nav-link ${p==='login.html'?'active':''}" href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a><a class="nav-link ${p==='register.html'?'active':''}" href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;
  return `<header class="nav"><div class="container nav-inner"><a class="brand" href="index.html"><div class="brand-mark">${icon('book-half')}</div><div class="brand-name"><strong>${t('appTitle')}</strong><br><span class="muted small">${t('tagline')}</span></div></a><nav class="nav-links">${u?logged:guest}</nav><div class="nav-actions"><div class="lang-select"><button class="icon-btn lang-toggle" id="langBtn" title="${t('language')}"><span id="langFlag">${flagIcon(lang())}</span><span id="langLabel">${LANGS[lang()].label}</span><i class="bi bi-chevron-down"></i></button><div class="lang-menu hidden" id="langMenu">${Object.entries(LANGS).map(([k,v])=>`<button class="lang-option ${k===lang()?'active':''}" data-lang="${k}"><span>${flagIcon(k)}</span><strong>${v.label}</strong><span class="muted small">${v.name||''}</span></button>`).join('')}</div></div><button class="icon-btn" id="themeBtn" title="${t('theme')}">${icon('palette2')}</button>${u?`${avatar(u)}<button class="btn ghost" id="logoutBtn">${icon('box-arrow-right')}<span>${t('exit')}</span></button>`:`<a class="btn primary" href="register.html">${icon('stars')}<span>${t('start')}</span></a>`}</div></div></header>`;
}
function mountChrome(){
  document.body.insertAdjacentHTML('afterbegin',nav());
  qs('#themeBtn')?.addEventListener('click',toggleTheme);
  qs('#logoutBtn')?.addEventListener('click',()=>{setCurrentUser(null);location.href='login.html'});
  qs('#langBtn')?.addEventListener('click',()=>qs('#langMenu')?.classList.toggle('hidden'));
  qsa('[data-lang]').forEach(b=>b.addEventListener('click',()=>{setLang(b.dataset.lang);location.reload()}));
  document.addEventListener('click',e=>{if(!e.target.closest('.lang-select'))qs('#langMenu')?.classList.add('hidden')});
}


Object.assign(I18N.en,{
  themesSubtitle:'Choose a readable theme from the menu with a live preview.',
  themePreviewHint:'Open the menu and pick a theme. The preview updates instantly.',
  chooseTheme:'Choose theme',
  themeMenuOpen:'Open theme menu',
  currentThemeLabel:'Current theme'
});
Object.assign(I18N.ru||{}, {
  themesSubtitle:'Выберите читабельную тему через меню с живым предпросмотром.',
  themePreviewHint:'Откройте меню и выберите тему. Предпросмотр обновляется сразу.',
  chooseTheme:'Выбрать тему',
  themeMenuOpen:'Открыть меню тем',
  currentThemeLabel:'Текущая тема'
});
Object.assign(I18N.pt||{}, {
  themesSubtitle:'Escolhe um tema legível pelo menu com pré-visualização ao vivo.',
  themePreviewHint:'Abre o menu e escolhe um tema. A pré-visualização muda imediatamente.',
  chooseTheme:'Escolher tema',
  themeMenuOpen:'Abrir menu de temas',
  currentThemeLabel:'Tema atual'
});


/* ===== ver32 robust language dropdown ===== */
function mountChrome(){
  document.body.insertAdjacentHTML('afterbegin',nav());

  const themeBtn=qs('#themeBtn');
  if(themeBtn) themeBtn.addEventListener('click',toggleTheme);

  const logoutBtn=qs('#logoutBtn');
  if(logoutBtn) logoutBtn.addEventListener('click',()=>{
    setCurrentUser(null);
    location.href='login.html';
  });

  const langSelect=qs('.lang-select');
  const langBtn=qs('#langBtn');
  const langMenu=qs('#langMenu');

  if(langBtn && langMenu){
    langBtn.setAttribute('type','button');
    langBtn.addEventListener('click',e=>{
      e.preventDefault();
      e.stopPropagation();
      langMenu.classList.toggle('hidden');
    });

    langMenu.addEventListener('click',e=>{
      const option=e.target.closest('[data-lang]');
      if(!option) return;
      e.preventDefault();
      e.stopPropagation();
      const next=option.dataset.lang;
      if(!I18N[next]) return;
      localStorage.setItem('lang',next);
      document.documentElement.lang=next;
      langMenu.classList.add('hidden');
      location.reload();
    });

    document.addEventListener('click',e=>{
      if(!e.target.closest('.lang-select')) langMenu.classList.add('hidden');
    });

    document.addEventListener('keydown',e=>{
      if(e.key==='Escape') langMenu.classList.add('hidden');
    });
  }
}


/* ===== ver33 registration age lock text ===== */
Object.assign(I18N.en||{}, {underAgeBlocked:'You are under 14. Registration is closed. Please come back when you turn 14.'});
Object.assign(I18N.pt||{}, {underAgeBlocked:'És menor de idade'});
Object.assign(I18N.es||{}, {underAgeBlocked:'Tienes menos de 14 años. El registro está bloqueado. Vuelve cuando cumplas 14.'});
Object.assign(I18N.fr||{}, {underAgeBlocked:'Tu as moins de 14 ans. L’inscription est bloquée. Reviens quand tu auras 14 ans.'});
Object.assign(I18N.de||{}, {underAgeBlocked:'Du bist unter 14. Die Registrierung ist gesperrt. Komm bitte wieder, wenn du 14 bist.'});
Object.assign(I18N.it||{}, {underAgeBlocked:'Hai meno di 14 anni. La registrazione è bloccata. Torna quando avrai compiuto 14 anni.'});
Object.assign(I18N.ru||{}, {underAgeBlocked:'Вам меньше 14 лет. Регистрация закрыта — возвращайтесь, когда исполнится 14.'});
Object.assign(I18N.ja||{}, {underAgeBlocked:'14歳未満のため登録できません。14歳になってから戻ってきてください。'});
Object.assign(I18N.zh||{}, {underAgeBlocked:'你未满 14 岁，注册已被阻止。请满 14 岁后再回来。'});
Object.assign(I18N.ar||{}, {underAgeBlocked:'عمرك أقل من 14 عامًا. تم حظر التسجيل. عُد عندما تبلغ 14 عامًا.'});
Object.assign(I18N.da||{}, {underAgeBlocked:'Du er under 14 år. Registrering er blokeret. Kom tilbage, når du fylder 14.'});
Object.assign(I18N.fi||{}, {underAgeBlocked:'Olet alle 14-vuotias. Rekisteröityminen on estetty. Palaa, kun täytät 14.'});
Object.assign(I18N.el||{}, {underAgeBlocked:'Είσαι κάτω των 14 ετών. Η εγγραφή έχει μπλοκαριστεί. Επέστρεψε όταν γίνεις 14.'});


/* ver37 guest landing translations */
Object.assign(I18N.en,{
  guestKicker:'For new authors',
  guestTitle:'A place where stories are written together',
  guestText:'Create an account, start your own story or continue someone else’s. The site combines writing, comments, reactions, chat, images and visual themes in one simple space.',
  guestStart:'Create free account',
  guestBookLabel:'Collaborative book',
  guestBookTitle:'One story. Many authors.',
  guestFeaturesTitle:'What you can do here',
  guestFeaturesSubtitle:'The cards switch automatically — see the main features before registration.',
  guestCtaTitle:'Ready to write your first chapter?',
  guestCtaText:'Register to save your profile, publish paragraphs and collaborate with other authors.',
  guestCreateAccount:'Start writing',
  featureWriteTitle:'Write stories',
  featureWriteText:'Create a story with a title, genre, cover and short description.',
  featureCollabTitle:'Collaborate',
  featureCollabText:'Different authors can add paragraphs to the same story and build one shared plot.',
  featureChatTitle:'Story chat',
  featureChatText:'Discuss the plot in a floating chat without leaving the story page.',
  featureReactTitle:'Reactions and comments',
  featureReactText:'React to paragraphs and leave comments on specific fragments.',
  featureImagesTitle:'Images and covers',
  featureImagesText:'Upload story covers and add images to paragraphs for a richer atmosphere.',
  featureThemesTitle:'Many themes',
  featureThemesText:'Choose bookish, anime, manga, animated and writer-inspired themes.',
  featureProfilesTitle:'Profiles and safety',
  featureProfilesText:'Edit your profile, email and password. Registration is blocked for users under 14.'
});
Object.assign(I18N.ru||{}, {
  guestKicker:'Для новых авторов',
  guestTitle:'Место, где истории пишут вместе',
  guestText:'Создайте аккаунт, начните свою историю или продолжите чужую. Сайт объединяет написание, комментарии, реакции, чат, изображения и темы оформления в одном удобном пространстве.',
  guestStart:'Создать аккаунт бесплатно',
  guestBookLabel:'Совместная книга',
  guestBookTitle:'Одна история. Много авторов.',
  guestFeaturesTitle:'Что можно делать на сайте',
  guestFeaturesSubtitle:'Карточки листаются автоматически — посмотрите основные возможности до регистрации.',
  guestCtaTitle:'Готовы написать первую главу?',
  guestCtaText:'Зарегистрируйтесь, чтобы сохранить профиль, публиковать абзацы и писать вместе с другими авторами.',
  guestCreateAccount:'Начать писать',
  featureWriteTitle:'Писать истории',
  featureWriteText:'Создавайте историю с названием, жанром, обложкой и коротким описанием.',
  featureCollabTitle:'Писать вместе',
  featureCollabText:'Разные авторы могут добавлять абзацы в одну историю и строить общий сюжет.',
  featureChatTitle:'Чат истории',
  featureChatText:'Обсуждайте сюжет в плавающем чате, не уходя со страницы истории.',
  featureReactTitle:'Реакции и комментарии',
  featureReactText:'Ставьте реакции на абзацы и оставляйте комментарии к конкретным фрагментам.',
  featureImagesTitle:'Картинки и обложки',
  featureImagesText:'Загружайте обложки историй и изображения к абзацам для атмосферы.',
  featureThemesTitle:'Много тем',
  featureThemesText:'Выбирайте книжные, anime, manga, анимированные и писательские темы.',
  featureProfilesTitle:'Профиль и безопасность',
  featureProfilesText:'Редактируйте профиль, почту и пароль. Регистрация младше 14 лет блокируется.'
});
Object.assign(I18N.pt||{}, {
  guestKicker:'Para novos autores',
  guestTitle:'Um lugar onde as histórias são escritas em conjunto',
  guestText:'Cria uma conta, começa a tua história ou continua a de outra pessoa. O site junta escrita, comentários, reações, chat, imagens e temas visuais num espaço simples.',
  guestStart:'Criar conta gratuita',
  guestBookLabel:'Livro colaborativo',
  guestBookTitle:'Uma história. Vários autores.',
  guestFeaturesTitle:'O que podes fazer aqui',
  guestFeaturesSubtitle:'Os cartões passam automaticamente — vê as principais funcionalidades antes do registo.',
  guestCtaTitle:'Pronto para escrever o primeiro capítulo?',
  guestCtaText:'Regista-te para guardar o perfil, publicar parágrafos e colaborar com outros autores.',
  guestCreateAccount:'Começar a escrever',
  featureWriteTitle:'Escrever histórias',
  featureWriteText:'Cria uma história com título, género, capa e uma descrição curta.',
  featureCollabTitle:'Colaborar',
  featureCollabText:'Vários autores podem adicionar parágrafos à mesma história e construir um enredo comum.',
  featureChatTitle:'Chat da história',
  featureChatText:'Discute o enredo num chat flutuante sem sair da página da história.',
  featureReactTitle:'Reações e comentários',
  featureReactText:'Reage aos parágrafos e deixa comentários em fragmentos específicos.',
  featureImagesTitle:'Imagens e capas',
  featureImagesText:'Carrega capas de histórias e adiciona imagens aos parágrafos para mais atmosfera.',
  featureThemesTitle:'Muitos temas',
  featureThemesText:'Escolhe temas de livro, anime, manga, animados e inspirados em escritores.',
  featureProfilesTitle:'Perfil e segurança',
  featureProfilesText:'Edita o perfil, email e palavra-passe sem que estas informações sejam partilhadas com outros utilizadores, exceto o nome do perfil. O utilizador pode inserir o email que achar melhor. O registo é bloqueado para menores de 14 anos.'
});


/* ===== ver39 UX helpers, delayed tooltips and Windows 10 easter egg ===== */
Object.assign(I18N.en,{
  helpCreate:'Creates a new story and opens the story setup page.',
  helpBrowse:'Opens the list of available and completed stories.',
  helpSettings:'Opens profile, password and visual theme settings.',
  helpLanguage:'Changes the interface language.',
  helpTheme:'Opens theme settings.',
  helpLogout:'Logs out of your account on this device.',
  helpSaveProfile:'Saves your name, email, avatar, bio and favourite genres.',
  helpChangePassword:'Changes your password after checking the current one.',
  helpThemeMenu:'Opens the list of available site themes.',
  helpPublish:'Publishes your paragraph in this story.',
  helpFinish:'Marks this story as completed. Only the creator can do this.',
  helpDeleteStory:'Deletes the entire story. Only the creator can do this.',
  helpDeleteParagraph:'Deletes this paragraph if it is yours or you created the story.',
  helpChat:'Opens the story chat.',
  helpResetWindows:'Restores the previous theme and disables the Windows easter egg.',
  windowsModeTitle:'Windows mode enabled',
  windowsModeText:'The site is temporarily styled like Windows 10.',
  fixEverything:'Fix everything back',
  easterThanks:'😊 Thanks for finding our easter egg! We will add more in the future.',
  themePreviewHint:'Pick a theme from the menu. The preview is clean and readable.',
  themesSubtitle:'Choose a visual theme with a clean preview.'
});
Object.assign(I18N.ru||{}, {
  helpCreate:'Создаёт новую историю и открывает страницу настройки истории.',
  helpBrowse:'Открывает список доступных и завершённых историй.',
  helpSettings:'Открывает настройки профиля, пароля и внешнего вида.',
  helpLanguage:'Меняет язык интерфейса.',
  helpTheme:'Открывает настройки тем оформления.',
  helpLogout:'Выходит из аккаунта на этом устройстве.',
  helpSaveProfile:'Сохраняет имя, почту, аватар, описание и любимые жанры.',
  helpChangePassword:'Меняет пароль после проверки текущего пароля.',
  helpThemeMenu:'Открывает список доступных тем сайта.',
  helpPublish:'Публикует ваш абзац в этой истории.',
  helpFinish:'Помечает историю как завершённую. Доступно только создателю.',
  helpDeleteStory:'Удаляет всю историю. Доступно только создателю.',
  helpDeleteParagraph:'Удаляет этот абзац, если он ваш или вы создатель истории.',
  helpChat:'Открывает чат истории.',
  helpResetWindows:'Возвращает прошлую тему и отключает пасхалку Windows.',
  windowsModeTitle:'Включён режим Windows',
  windowsModeText:'Сайт временно оформлен в стиле Windows 10.',
  fixEverything:'Исправить всё как было',
  easterThanks:'😊 Спасибо, что нашли нашу пасхалку, в будущем добавим ещё.',
  themePreviewHint:'Выберите тему из меню. Предпросмотр теперь чистый и читабельный.',
  themesSubtitle:'Выберите визуальную тему с понятным предпросмотром.'
});
Object.assign(I18N.pt||{}, {
  helpCreate:'Cria uma nova história e abre a página de configuração.',
  helpBrowse:'Abre a lista de histórias disponíveis e concluídas.',
  helpSettings:'Abre as definições de perfil, palavra-passe e tema visual.',
  helpLanguage:'Altera o idioma da interface.',
  helpTheme:'Abre as definições de temas.',
  helpLogout:'Sai da tua conta neste dispositivo.',
  helpSaveProfile:'Guarda nome, email, avatar, bio e géneros favoritos.',
  helpChangePassword:'Altera a palavra-passe depois de verificar a atual.',
  helpThemeMenu:'Abre a lista de temas disponíveis.',
  helpPublish:'Publica o teu parágrafo nesta história.',
  helpFinish:'Marca a história como concluída. Só o criador pode fazê-lo.',
  helpDeleteStory:'Apaga a história inteira. Só o criador pode fazê-lo.',
  helpDeleteParagraph:'Apaga este parágrafo se for teu ou se criaste a história.',
  helpChat:'Abre o chat da história.',
  helpResetWindows:'Repõe o tema anterior e desativa a surpresa Windows.',
  windowsModeTitle:'Modo Windows ativado',
  windowsModeText:'O site está temporariamente com estilo Windows 10.',
  fixEverything:'Corrigir tudo como estava',
  easterThanks:'😊 Obrigado por encontrares a nossa surpresa! No futuro vamos adicionar mais.',
  themePreviewHint:'Escolhe um tema no menu. A pré-visualização é limpa e legível.',
  themesSubtitle:'Escolhe um tema visual com uma pré-visualização clara.'
});

if(window.THEME_LIBRARY){
  window.THEME_LIBRARY['windows-10']={name:'Windows 10',category:'Easter egg',desc:'Desktop, taskbar and blue tiles inspired by Windows 10.',animated:false};
  if(window.THEME_ORDER && !window.THEME_ORDER.includes('windows-10')) window.THEME_ORDER.push('windows-10');
}

const originalSetThemeForWindows=setTheme;
setTheme=function(themeId){
  originalSetThemeForWindows(themeId);
  document.documentElement.classList.toggle('windows-mode',themeId==='windows-10');
};
const originalCurrentThemeForWindows=currentTheme;
currentTheme=function(){
  if(localStorage.getItem('windowsEasterActive')==='yes') return 'windows-10';
  return originalCurrentThemeForWindows();
};
setTheme(currentTheme());

function activateWindowsEaster(){
  if(localStorage.getItem('windowsEasterActive')==='yes') return;
  localStorage.setItem('preWindowsTheme',currentTheme());
  localStorage.setItem('windowsEasterActive','yes');
  setTheme('windows-10');
  document.body.classList.add('windows-easter-flash');
  setTimeout(()=>document.body.classList.remove('windows-easter-flash'),1000);
}
(function listenWindowsEgg(){
  let buffer='';
  const targets=['windows','цштвщцы'];
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    if(e.key.length!==1) return;
    buffer=(buffer+e.key.toLowerCase()).slice(-12);
    if(targets.some(word=>buffer.endsWith(word))) activateWindowsEaster();
  });
})();

function addHelpAttributes(){
  const pairs=[
    ['a[href="create.html"]','helpCreate'],
    ['a[href="stories.html"]','helpBrowse'],
    ['a[href="settings.html"]','helpSettings'],
    ['#langBtn','helpLanguage'],
    ['#themeBtn','helpTheme'],
    ['#logoutBtn','helpLogout'],
    ['#profileForm button[type="submit"], #profileForm button:not([type])','helpSaveProfile'],
    ['#passwordForm button[type="submit"], #passwordForm button:not([type])','helpChangePassword'],
    ['#themeMenuBtn','helpThemeMenu'],
    ['#paragraphForm button[type="submit"], #paragraphForm button:not([type])','helpPublish'],
    ['#finishBtn','helpFinish'],
    ['#deleteStoryBtn','helpDeleteStory'],
    ['[data-delete-para]','helpDeleteParagraph'],
    ['#chatBtn','helpChat'],
    ['#resetWindowsBtn','helpResetWindows']
  ];
  pairs.forEach(([selector,key])=>qsa(selector).forEach(el=>{
    if(!el.dataset.helpKey) el.dataset.helpKey=key;
    el.setAttribute('aria-describedby','delayed-help-tooltip');
  }));
}
function initDelayedTooltips(){
  if(qs('#delayed-help-tooltip')) return;
  const tip=document.createElement('div');
  tip.id='delayed-help-tooltip';
  tip.className='delayed-help-tooltip';
  document.body.appendChild(tip);
  let timer=null, active=null;
  function hide(){
    clearTimeout(timer);
    timer=null;
    active=null;
    tip.classList.remove('show');
  }
  function showFor(el){
    const text=el.dataset.help || t(el.dataset.helpKey||'');
    if(!text || text===el.dataset.helpKey) return;
    active=el;
    tip.textContent=text;
    const r=el.getBoundingClientRect();
    const top=Math.max(12,r.top-12-tip.offsetHeight);
    let left=r.left+r.width/2;
    tip.style.left=left+'px';
    tip.style.top=top+'px';
    tip.classList.add('show');
  }
  document.addEventListener('pointerover',e=>{
    const el=e.target.closest('[data-help-key],[data-help]');
    if(!el) return;
    clearTimeout(timer);
    timer=setTimeout(()=>showFor(el),5000);
  });
  document.addEventListener('pointerout',e=>{
    const el=e.target.closest('[data-help-key],[data-help]');
    if(!el) return;
    if(!e.relatedTarget || !el.contains(e.relatedTarget)) hide();
  });
  document.addEventListener('focusin',e=>{
    const el=e.target.closest('[data-help-key],[data-help]');
    if(!el) return;
    clearTimeout(timer);
    timer=setTimeout(()=>showFor(el),5000);
  });
  document.addEventListener('focusout',hide);
  window.addEventListener('scroll',()=>{ if(active) hide(); },{passive:true});
}
const originalMountChromeForUX=mountChrome;
mountChrome=function(){
  originalMountChromeForUX();
  addHelpAttributes();
  initDelayedTooltips();
  setTimeout(addHelpAttributes,300);
  setTimeout(addHelpAttributes,1200);
};
new MutationObserver(()=>addHelpAttributes()).observe(document.documentElement,{childList:true,subtree:true});


/* ===== ver41 full Windows 10 simulator easter egg ===== */
Object.assign(I18N.en,{
  winDesktopHome:'Home',winDesktopStories:'Stories',winDesktopCreate:'New story',winDesktopSettings:'Settings',winDesktopLogin:'Login',winDesktopRegister:'Register',
  winStartTitle:'Collaborative Stories',winStartSubtitle:'Windows 10 simulator mode',winSearchPlaceholder:'Search the site and stories',winTaskView:'Task view',winActionCenter:'Action Center',winClockLabel:'Clock',winSimulatorNotice:'Windows 10 simulator is active. Open Settings to restore the normal site.'
});
Object.assign(I18N.ru||{}, {
  winDesktopHome:'Главная',winDesktopStories:'Истории',winDesktopCreate:'Новая история',winDesktopSettings:'Настройки',winDesktopLogin:'Вход',winDesktopRegister:'Регистрация',
  winStartTitle:'Совместные истории',winStartSubtitle:'Режим симулятора Windows 10',winSearchPlaceholder:'Поиск по сайту и историям',winTaskView:'Представление задач',winActionCenter:'Центр уведомлений',winClockLabel:'Часы',winSimulatorNotice:'Активен симулятор Windows 10. Откройте настройки, чтобы вернуть обычный сайт.'
});
Object.assign(I18N.pt||{}, {
  winDesktopHome:'Início',winDesktopStories:'Histórias',winDesktopCreate:'Nova história',winDesktopSettings:'Definições',winDesktopLogin:'Entrar',winDesktopRegister:'Registar',
  winStartTitle:'Histórias Colaborativas',winStartSubtitle:'Modo simulador Windows 10',winSearchPlaceholder:'Pesquisar no site e nas histórias',winTaskView:'Vista de tarefas',winActionCenter:'Centro de ações',winClockLabel:'Relógio',winSimulatorNotice:'O simulador Windows 10 está ativo. Abre as definições para voltar ao site normal.'
});

function isWindowsSimulatorActive(){return currentTheme&&currentTheme()==='windows-10'}
function windowsDesktopItems(){
  const u=currentUser();
  const items=[
    {href:'index.html',icon:'house-door-fill',label:t('winDesktopHome'),kind:'app'},
    {href:'stories.html',icon:'book-fill',label:t('winDesktopStories'),kind:'folder'},
    {href:'create.html',icon:'file-earmark-plus-fill',label:t('winDesktopCreate'),kind:'file'},
    {href:'settings.html',icon:'gear-fill',label:t('winDesktopSettings'),kind:'gear'}
  ];
  if(!u){
    items.splice(2,1,{href:'login.html',icon:'box-arrow-in-right',label:t('winDesktopLogin'),kind:'app'},{href:'register.html',icon:'person-plus-fill',label:t('winDesktopRegister'),kind:'app'});
  }
  return items;
}
function windowsDesktopLayerHTML(){
  return `<div id="win10DesktopLayer" class="win10-desktop-layer">
    <div class="win10-desktop-icons">
      ${windowsDesktopItems().map(item=>`<a class="win10-shortcut" href="${item.href}" data-kind="${item.kind}"><span class="win10-shortcut-icon"><i class="bi bi-${item.icon}"></i></span><span class="win10-shortcut-label">${esc(item.label)}</span></a>`).join('')}
    </div>
    <section id="win10StartMenu" class="win10-start-menu hidden">
      <div class="win10-start-rail">
        <a href="settings.html" title="${t('settings')}"><i class="bi bi-gear"></i></a>
        <button type="button" id="win10StartClose" title="Close"><i class="bi bi-x-lg"></i></button>
      </div>
      <div class="win10-start-content">
        <div class="win10-user-tile">${avatar(currentUser()||{username:'Guest'},'avatar sm')}<div><strong>${esc(currentUser()?.username||t('winDesktopLogin'))}</strong><span>${t('winStartSubtitle')}</span></div></div>
        <div class="win10-search-box"><i class="bi bi-search"></i><span>${t('winSearchPlaceholder')}</span></div>
        <div class="win10-tile-grid">
          <a class="win10-tile wide" href="stories.html"><i class="bi bi-book-fill"></i><span>${t('stories')}</span></a>
          <a class="win10-tile" href="create.html"><i class="bi bi-pencil-square"></i><span>${t('create')}</span></a>
          <a class="win10-tile" href="settings.html"><i class="bi bi-palette2"></i><span>${t('settings')}</span></a>
          <a class="win10-tile accent" href="index.html"><i class="bi bi-stars"></i><span>${t('winStartTitle')}</span></a>
        </div>
      </div>
    </section>
    <div class="win10-desktop-notice"><i class="bi bi-windows"></i><span>${t('winSimulatorNotice')}</span></div>
  </div>`;
}
function mountWindowsSimulator(){
  let layer=qs('#win10DesktopLayer');
  if(!layer){
    document.body.insertAdjacentHTML('afterbegin',windowsDesktopLayerHTML());
  }else{
    layer.outerHTML=windowsDesktopLayerHTML();
  }
  updateWindowsSimulatorVisibility();
  qs('#win10StartClose')?.addEventListener('click',()=>qs('#win10StartMenu')?.classList.add('hidden'));
  qs('#win10DesktopLayer')?.addEventListener('click',e=>{
    if(e.target.id==='win10DesktopLayer') qs('#win10StartMenu')?.classList.add('hidden');
  });
  updateWinClock();
  if(!window.__winClockTimer){window.__winClockTimer=setInterval(updateWinClock,15000)}
}
function updateWindowsSimulatorVisibility(){
  const active=isWindowsSimulatorActive();
  document.documentElement.classList.toggle('win10-simulator',active);
  const layer=qs('#win10DesktopLayer');
  if(layer) layer.classList.toggle('hidden',!active);
  if(!active) qs('#win10StartMenu')?.classList.add('hidden');
}
function toggleWinStartMenu(){
  if(!isWindowsSimulatorActive()) return;
  qs('#win10StartMenu')?.classList.toggle('hidden');
}
function updateWinClock(){
  const slot=qs('#win10Clock');
  if(!slot) return;
  const now=new Date();
  slot.innerHTML=`<span>${now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</span><span>${now.toLocaleDateString()}</span>`;
}
const previousSetThemeForWinSimulator=setTheme;
setTheme=function(themeId){
  previousSetThemeForWinSimulator(themeId);
  updateWindowsSimulatorVisibility();
  if(themeId==='windows-10') mountWindowsSimulator();
};
const previousActivateWindowsEaster=activateWindowsEaster;
activateWindowsEaster=function(){
  previousActivateWindowsEaster();
  mountWindowsSimulator();
  qs('#win10StartMenu')?.classList.remove('hidden');
  setTimeout(()=>qs('#win10StartMenu')?.classList.add('hidden'),2200);
};
const previousMountChromeForWinSimulator=mountChrome;
mountChrome=function(){
  previousMountChromeForWinSimulator();
  mountWindowsSimulator();
  const brand=qs('.brand');
  if(brand){
    brand.addEventListener('click',e=>{
      if(!isWindowsSimulatorActive()) return;
      e.preventDefault();
      toggleWinStartMenu();
    });
  }
  const navActions=qs('.nav-actions');
  if(navActions && !qs('#win10Clock')){
    navActions.insertAdjacentHTML('beforeend',`<button id="win10TaskView" class="win10-task-btn" type="button" title="${t('winTaskView')}"><i class="bi bi-window-stack"></i></button><button id="win10ActionCenter" class="win10-task-btn" type="button" title="${t('winActionCenter')}"><i class="bi bi-chat-square-text"></i></button><div id="win10Clock" class="win10-clock" aria-label="${t('winClockLabel')}"></div>`);
  }
  updateWinClock();
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && isWindowsSimulatorActive()) qs('#win10StartMenu')?.classList.add('hidden');
});


/* ===== ver42 site footer ===== */
Object.assign(I18N.en,{
  footerAboutTitle:'About the site',
  footerAboutText:'Collaborative Stories is a space where several authors can create one story together: start a plot, continue fragments, comment, react and discuss ideas in the story chat.',
  footerNavigationTitle:'Navigation',
  footerContactTitle:'Contact',
  footerContactText:'For questions, suggestions or support, write to:',
  footerPrivacyNote:'Profile email and password are not shown to other users. Only the profile name is visible.',
  footerCopyright:'Collaborative Stories'
});
Object.assign(I18N.pt||{},{
  footerAboutTitle:'Sobre o site',
  footerAboutText:'Histórias Colaborativas é um espaço onde vários autores podem criar uma história em conjunto: começar um enredo, continuar fragmentos, comentar, reagir e discutir ideias no chat da história.',
  footerNavigationTitle:'Navegação',
  footerContactTitle:'Contacto',
  footerContactText:'Para dúvidas, sugestões ou apoio, escreve para:',
  footerPrivacyNote:'O email e a palavra-passe do perfil não são mostrados a outros utilizadores. Apenas o nome do perfil é visível.',
  footerCopyright:'Histórias Colaborativas'
});
Object.assign(I18N.ru||{},{
  footerAboutTitle:'О сайте',
  footerAboutText:'Совместные истории — это пространство, где несколько авторов могут писать одну историю вместе: начинать сюжет, продолжать фрагменты, комментировать, ставить реакции и обсуждать идеи в чате истории.',
  footerNavigationTitle:'Навигация',
  footerContactTitle:'Связь',
  footerContactText:'По вопросам, предложениям или поддержке пишите на:',
  footerPrivacyNote:'Почта и пароль профиля не показываются другим пользователям. Видно только имя профиля.',
  footerCopyright:'Совместные истории'
});
Object.assign(I18N.es||{},{
  footerAboutTitle:'Sobre el sitio',
  footerAboutText:'Historias Colaborativas es un espacio donde varios autores pueden crear una historia juntos: iniciar una trama, continuar fragmentos, comentar, reaccionar y debatir ideas en el chat.',
  footerNavigationTitle:'Navegación',
  footerContactTitle:'Contacto',
  footerContactText:'Para dudas, sugerencias o soporte, escribe a:',
  footerPrivacyNote:'El email y la contraseña del perfil no se muestran a otros usuarios. Solo se ve el nombre del perfil.',
  footerCopyright:'Historias Colaborativas'
});

const SITE_CONTACT_EMAIL='testmail@example.com';

function siteFooterHTML(){
  const u=currentUser();
  const navLinks = u
    ? `<a href="index.html">${icon('house-door')}<span>${t('home')}</span></a>
       <a href="stories.html">${icon('book')}<span>${t('stories')}</span></a>
       <a href="create.html">${icon('pen')}<span>${t('create')}</span></a>
       <a href="settings.html">${icon('gear')}<span>${t('settings')}</span></a>`
    : `<a href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a>
       <a href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;
  return `<footer id="siteFooter" class="site-footer">
    <div class="container site-footer-inner">
      <section class="site-footer-card footer-about">
        <div class="footer-mark">${icon('book-half')}</div>
        <div>
          <h2>${t('footerAboutTitle')}</h2>
          <p>${t('footerAboutText')}</p>
          <p class="footer-note-line">${icon('shield-check')}<span>${t('footerPrivacyNote')}</span></p>
        </div>
      </section>
      <section class="site-footer-card">
        <h2>${t('footerNavigationTitle')}</h2>
        <nav class="footer-links">${navLinks}</nav>
      </section>
      <section class="site-footer-card">
        <h2>${t('footerContactTitle')}</h2>
        <p>${t('footerContactText')}</p>
        <a class="footer-mail" href="mailto:${SITE_CONTACT_EMAIL}">${icon('envelope-at')}<span>${SITE_CONTACT_EMAIL}</span></a>
      </section>
    </div>
    <div class="container site-footer-bottom">
      <span>© ${new Date().getFullYear()} ${t('footerCopyright')}</span>
      <span>${SITE_CONTACT_EMAIL}</span>
    </div>
  </footer>`;
}

function mountSiteFooter(){
  const old=qs('#siteFooter');
  if(old) old.remove();
  document.body.insertAdjacentHTML('beforeend',siteFooterHTML());
}

const previousMountChromeForFooter=mountChrome;
mountChrome=function(){
  previousMountChromeForFooter();
  mountSiteFooter();
};


/* ===== ver43 compact UX fixes ===== */
Object.assign(I18N.en||{}, {
  guestFeaturesSubtitle:'Two feature cards are shown at once and switch automatically.',
  themesSubtitle:'Choose a clear visual theme.',
  themeCompactHint:'The whole interface changes immediately after selecting a theme.',
  themeListHint:'Compact list · 2–3 columns on wide screens',
  footerAuthors:'Created by Demian Panov and Inês Silva'
});
Object.assign(I18N.ru||{}, {
  guestFeaturesSubtitle:'Одновременно показываются две карточки возможностей, они листаются автоматически.',
  themesSubtitle:'Выберите понятную тему оформления.',
  themeCompactHint:'Интерфейс меняется сразу после выбора темы.',
  themeListHint:'Компактный список · 2–3 колонки на широком экране',
  footerAuthors:'Авторство: Demian Panov e Inês Silva'
});
Object.assign(I18N.pt||{}, {
  guestFeaturesSubtitle:'São mostrados dois cartões de funcionalidades ao mesmo tempo e mudam automaticamente.',
  themesSubtitle:'Escolhe um tema visual claro.',
  themeCompactHint:'A interface muda imediatamente depois de escolheres um tema.',
  themeListHint:'Lista compacta · 2–3 colunas em ecrãs largos',
  footerAuthors:'Autoria: Demian Panov e Inês Silva'
});
Object.assign(I18N.es||{}, {
  guestFeaturesSubtitle:'Se muestran dos tarjetas de funciones a la vez y cambian automáticamente.',
  themesSubtitle:'Elige un tema visual claro.',
  themeCompactHint:'La interfaz cambia inmediatamente al elegir un tema.',
  themeListHint:'Lista compacta · 2–3 columnas en pantallas grandes',
  footerAuthors:'Autoría: Demian Panov e Inês Silva'
});

function siteFooterHTML(){
  const u=currentUser();
  const navLinks = u
    ? `<a href="index.html">${icon('house-door')}<span>${t('home')}</span></a>
       <a href="stories.html">${icon('book')}<span>${t('stories')}</span></a>
       <a href="create.html">${icon('pen')}<span>${t('create')}</span></a>
       <a href="settings.html">${icon('gear')}<span>${t('settings')}</span></a>`
    : `<a href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a>
       <a href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;
  return `<footer id="siteFooter" class="site-footer">
    <div class="container site-footer-inner">
      <section class="site-footer-card footer-about">
        <div class="footer-mark">${icon('book-half')}</div>
        <div>
          <h2>${t('footerAboutTitle')}</h2>
          <p>${t('footerAboutText')}</p>
          <p class="footer-note-line">${icon('shield-check')}<span>${t('footerPrivacyNote')}</span></p>
        </div>
      </section>
      <section class="site-footer-card">
        <h2>${t('footerNavigationTitle')}</h2>
        <nav class="footer-links">${navLinks}</nav>
      </section>
      <section class="site-footer-card">
        <h2>${t('footerContactTitle')}</h2>
        <p>${t('footerContactText')}</p>
        <a class="footer-mail" href="mailto:${SITE_CONTACT_EMAIL}">${icon('envelope-at')}<span>${SITE_CONTACT_EMAIL}</span></a>
      </section>
    </div>
    <div class="container site-footer-bottom">
      <span>© ${new Date().getFullYear()} ${t('footerCopyright')}</span>
      <span>${t('footerAuthors')}</span>
      <span>${SITE_CONTACT_EMAIL}</span>
    </div>
  </footer>`;
}


/* ===== ver44 Ukrainian localization + even guest carousel cards ===== */
LANGS.uk={label:'UK',flag:'🇺🇦',name:'Українська'};
I18N.uk={...I18N.en,
  appTitle:'Спільні історії',
  tagline:'пишіть разом',
  home:'Головна',stories:'Історії',create:'Створити',settings:'Налаштування',login:'Вхід',register:'Реєстрація',exit:'Вийти',start:'Почати',theme:'Тема',language:'Мова',
  heroKicker:'Сучасна студія історій',heroTitle:'Створюйте історії разом',heroText:'Вітаємо, {name}. Почніть нову історію, продовжіть ідею іншого автора або читайте завершені роботи.',
  createStory:'Створити історію',browseStories:'Переглянути історії',readContinue:'Читати й продовжити',readContinueText:'Відкрийте доступну історію та додайте свій фрагмент.',startStory:'Почати історію',startStoryText:'Додайте назву, жанр, обкладинку й коротку ідею.',yourProfile:'Ваш профіль',yourProfileText:'Змініть аватар, email, пароль і вподобання.',recentStories:'Останні історії',seeAll:'Дивитися всі',noStories:'Історій поки немає. Створіть першу.',
  welcomeBack:'З поверненням',signInHelp:'Увійдіть за іменем або email.',nameOrEmail:'Ім’я або email',password:'Пароль',noAccount:'Немає акаунта?',createOne:'Створити',wrongLogin:'Неправильне ім’я/email або пароль.',
  createAccount:'Створити акаунт',createAccountText:'Почніть писати історії з іншими авторами.',name:'Ім’я',email:'Email',confirmPassword:'Підтвердити пароль',dateOfBirth:'Дата народження',ageHelp:'Щоб користуватися сайтом, вам має бути щонайменше 14 років.',invalidBirthDate:'Введіть коректну дату народження.',ageRestricted:'Щоб створити акаунт і зайти на сайт, вам має бути щонайменше 14 років.',alreadyAccount:'Вже маєте акаунт?',fillRequired:'Заповніть усі обов’язкові поля.',passwordsDoNotMatch:'Паролі не збігаються.',emailUsed:'Цей email уже використовується.',underAgeBlocked:'Вам менше 14 років. Реєстрацію закрито — поверніться, коли вам виповниться 14.',
  createPageTitle:'Створити історію',createPageText:'Не ускладнюйте: чіткої ідеї достатньо, щоб інші могли долучитися.',title:'Назва',genre:'Жанр',description:'Опис',descriptionPlaceholder:'Про що ця історія?',createAndOpen:'Створити й відкрити',coverImage:'Зображення обкладинки',coverAdd:'Натисніть, щоб додати обкладинку',coverHelp:'Обкладинка робить історію схожою на справжню книгу.',titleRequired:'Назва обов’язкова.',coverPreview:'Попередній перегляд обкладинки',
  storiesTitle:'Історії',storiesSubtitle:'Знайдіть історію та продовжіть писати.',newStory:'Нова історія',searchPlaceholder:'Пошук за назвою або описом',allGenres:'Усі жанри',available:'Доступні',completed:'Завершені',nothingFound:'Нічого не знайдено.',noDescription:'Без опису',paragraphs:'абзаців',writers:'авторів',open:'Відкрити',read:'Читати',story:'Історія',
  settingsTitle:'Налаштування',settingsSubtitle:'Керуйте профілем, безпекою акаунта й виглядом сайту.',profile:'Профіль',bio:'Про себе',favouriteGenres:'Улюблені жанри',prefsPlaceholder:'Драма, фентезі',saveProfile:'Зберегти профіль',passwordSection:'Пароль',currentPassword:'Поточний пароль',newPassword:'Новий пароль',confirmNewPassword:'Підтвердити новий пароль',changePassword:'Змінити пароль',nameEmailRequired:'Ім’я та email обов’язкові.',profileUpdated:'Профіль оновлено.',currentPasswordWrong:'Поточний пароль неправильний.',newPasswordShort:'Новий пароль має містити щонайменше 6 символів.',newPasswordsMismatch:'Нові паролі не збігаються.',passwordChanged:'Пароль змінено.',
  backToStories:'Назад до історій',continueStory:'Продовжити історію',yourParagraph:'Ваш абзац',paragraphPlaceholder:'Напишіть наступний фрагмент...',addImages:'Додати зображення',publishParagraph:'Опублікувати абзац',finishStory:'Завершити історію',deleteStory:'Видалити історію',delete:'Видалити',addComment:'Додати коментар',send:'Надіслати',storyChat:'Чат історії',messagePlaceholder:'Повідомлення',noMessages:'Повідомлень поки немає.',storyNotFound:'Історію не знайдено.',noParagraphs:'Абзаців поки немає. Станьте першим, хто продовжить історію.',words:'слів',onlyCreatorFinish:'Завершити історію може лише її автор.',onlyCreatorDelete:'Видалити історію може лише її автор.',deleteStoryConfirm:'Видалити цю історію?',deleteParagraphConfirm:'Видалити цей абзац?',deleteParagraphDenied:'Ви можете видалити лише свій абзац.',
  tutorialKicker:'Швидкий туторіал',tutorialWelcomeTitle:'Вітаємо',tutorialWelcomeText:'Цей сайт дозволяє кільком авторам створювати одну історію разом.',tutorialStoriesTitle:'Історії',tutorialStoriesText:'Відкрийте “Історії”, щоб читати, шукати, долучатися або продовжувати історію.',tutorialWritingTitle:'Написання',tutorialWritingText:'Усередині історії можна додати абзац, завантажити зображення, поставити реакцію й залишити коментар.',tutorialSettingsTitle:'Налаштування',tutorialSettingsText:'Оновіть профіль, email і пароль у налаштуваннях. Чат завжди знаходиться в куті сторінки історії.',skip:'Пропустити',next:'Далі',finish:'Готово',
  themesTitle:'Студія тем',themesSubtitle:'Оберіть зрозумілу тему оформлення.',themePreviewHint:'Натисніть на тему, щоб застосувати її одразу.',themeApply:'Вибрати',themeActive:'Активна',themeChanged:'Тему змінено: {theme}.',animatedLabel:'Анімована',staticLabel:'Статична',themeCompactHint:'Інтерфейс змінюється одразу після вибору теми.',themeListHint:'Компактний список · 2–3 колонки на широкому екрані',
  guestKicker:'Для нових авторів',guestTitle:'Місце, де історії пишуть разом',guestText:'Створіть акаунт, почніть власну історію або продовжіть чужу. Сайт об’єднує написання, коментарі, реакції, чат, зображення й теми оформлення в одному зручному просторі.',guestStart:'Створити акаунт безкоштовно',guestBookLabel:'Спільна книга',guestBookTitle:'Одна історія. Багато авторів.',guestFeaturesTitle:'Що можна робити на сайті',guestFeaturesSubtitle:'Одночасно показуються дві картки можливостей, вони перегортаються автоматично.',guestCtaTitle:'Готові написати перший розділ?',guestCtaText:'Зареєструйтеся, щоб зберегти профіль, публікувати абзаци й писати разом з іншими авторами.',guestCreateAccount:'Почати писати',
  featureWriteTitle:'Писати історії',featureWriteText:'Створюйте історію з назвою, жанром, обкладинкою та коротким описом.',featureCollabTitle:'Писати разом',featureCollabText:'Різні автори можуть додавати абзаци до однієї історії та будувати спільний сюжет.',featureChatTitle:'Чат історії',featureChatText:'Обговорюйте сюжет у плаваючому чаті, не залишаючи сторінку історії.',featureReactTitle:'Реакції та коментарі',featureReactText:'Ставте реакції на абзаци й залишайте коментарі до конкретних фрагментів.',featureImagesTitle:'Зображення та обкладинки',featureImagesText:'Завантажуйте обкладинки історій і зображення до абзаців для атмосфери.',featureThemesTitle:'Багато тем',featureThemesText:'Обирайте книжкові, anime, manga, анімовані й письменницькі теми.',featureProfilesTitle:'Профіль і безпека',featureProfilesText:'Редагуйте профіль, email і пароль. Реєстрація для молодших за 14 років блокується.',featureDraftsTitle:'Чернетки й зручність',featureDraftsText:'Текст абзацу зберігається локально під час написання, тому його складніше випадково втратити.',
  footerAboutTitle:'Про сайт',footerAboutText:'Спільні історії — це простір, де кілька авторів можуть писати одну історію разом: починати сюжет, продовжувати фрагменти, коментувати, ставити реакції й обговорювати ідеї в чаті історії.',footerNavigationTitle:'Навігація',footerContactTitle:'Зв’язок',footerContactText:'З питаннями, пропозиціями або підтримкою пишіть на:',footerPrivacyNote:'Email і пароль профілю не показуються іншим користувачам. Видно лише ім’я профілю.',footerCopyright:'Спільні історії',footerAuthors:'Авторство: Demian Panov e Inês Silva',
  helpCreate:'Створює нову історію та відкриває сторінку налаштування.',helpBrowse:'Відкриває список доступних і завершених історій.',helpSettings:'Відкриває налаштування профілю, пароля й теми.',helpLanguage:'Змінює мову інтерфейсу.',helpTheme:'Відкриває налаштування тем.',helpLogout:'Виходить з акаунта на цьому пристрої.',
  windowsFixButton:'Виправити все як було',windowsFoundMessage:'😊 Дякуємо, що знайшли нашу пасхалку, у майбутньому додамо ще.',winTaskView:'Перегляд завдань',winActionCenter:'Центр сповіщень',winClockLabel:'Годинник Windows'
};
Object.assign(I18N.en||{}, {featureDraftsTitle:'Drafts and comfort',featureDraftsText:'Your paragraph text is saved locally while writing, so it is harder to lose by accident.'});
Object.assign(I18N.ru||{}, {featureDraftsTitle:'Черновики и удобство',featureDraftsText:'Текст абзаца сохраняется локально во время написания, поэтому его сложнее случайно потерять.'});
Object.assign(I18N.pt||{}, {featureDraftsTitle:'Rascunhos e conforto',featureDraftsText:'O texto do parágrafo fica guardado localmente enquanto escreves, por isso é mais difícil perdê-lo por acidente.'});
Object.assign(I18N.es||{}, {featureDraftsTitle:'Borradores y comodidad',featureDraftsText:'El texto del párrafo se guarda localmente mientras escribes, así es más difícil perderlo por accidente.'});


/* ===== ver45 Belarusian + Korean localization, logical language order and generated logo ===== */
LANGS.be={label:'BE',flag:'🇧🇾',name:'Беларуская'};
LANGS.ko={label:'KO',flag:'🇰🇷',name:'한국어'};

I18N.be={...I18N.ru,
  appTitle:'Сумесныя гісторыі',tagline:'пішыце разам',home:'Галоўная',stories:'Гісторыі',create:'Стварыць',settings:'Налады',login:'Уваход',register:'Рэгістрацыя',exit:'Выйсці',start:'Пачаць',theme:'Тэма',language:'Мова',
  heroKicker:'Сучасная студыя гісторый',heroTitle:'Стварайце гісторыі разам',heroText:'Вітаем, {name}. Пачніце новую гісторыю, працягніце ідэю іншага аўтара або чытайце завершаныя працы.',
  createStory:'Стварыць гісторыю',browseStories:'Глядзець гісторыі',readContinue:'Чытаць і працягнуць',readContinueText:'Адкрыйце даступную гісторыю і дадайце свой фрагмент.',startStory:'Пачаць гісторыю',startStoryText:'Дадайце назву, жанр, вокладку і кароткую ідэю.',yourProfile:'Ваш профіль',yourProfileText:'Змяняйце аватар, email, пароль і перавагі.',recentStories:'Апошнія гісторыі',seeAll:'Глядзець усе',noStories:'Гісторый пакуль няма. Стварыце першую.',
  welcomeBack:'З вяртаннем',signInHelp:'Увайдзіце па імені або email.',nameOrEmail:'Імя або email',password:'Пароль',noAccount:'Няма акаўнта?',createOne:'Стварыць',wrongLogin:'Няправільнае імя/email або пароль.',
  createAccount:'Стварыць акаўнт',createAccountText:'Пачніце пісаць гісторыі з іншымі аўтарамі.',name:'Імя',email:'Email',confirmPassword:'Пацвердзіць пароль',dateOfBirth:'Дата нараджэння',ageHelp:'Каб карыстацца сайтам, вам павінна быць не менш за 14 гадоў.',invalidBirthDate:'Увядзіце карэктную дату нараджэння.',ageRestricted:'Каб стварыць акаўнт і зайсці на сайт, вам павінна быць не менш за 14 гадоў.',alreadyAccount:'Ужо ёсць акаўнт?',fillRequired:'Запоўніце ўсе абавязковыя палі.',passwordsDoNotMatch:'Паролі не супадаюць.',emailUsed:'Гэты email ужо выкарыстоўваецца.',underAgeBlocked:'Вам менш за 14 гадоў. Рэгістрацыя закрыта — вярніцеся, калі вам споўніцца 14.',
  createPageTitle:'Стварыць гісторыю',createPageText:'Не ўскладняйце: выразнай ідэі дастаткова, каб іншыя далучыліся.',title:'Назва',genre:'Жанр',description:'Апісанне',descriptionPlaceholder:'Пра што гэтая гісторыя?',createAndOpen:'Стварыць і адкрыць',coverImage:'Выява вокладкі',coverAdd:'Націсніце, каб дадаць вокладку',coverHelp:'Вокладка робіць гісторыю падобнай да сапраўднай кнігі.',titleRequired:'Назва абавязковая.',coverPreview:'Папярэдні прагляд вокладкі',
  storiesTitle:'Гісторыі',storiesSubtitle:'Знайдзіце гісторыю і працягніце пісаць.',newStory:'Новая гісторыя',searchPlaceholder:'Пошук па назве або апісанні',allGenres:'Усе жанры',available:'Даступныя',completed:'Завершаныя',nothingFound:'Нічога не знойдзена.',noDescription:'Без апісання',paragraphs:'абзацаў',writers:'аўтараў',open:'Адкрыць',read:'Чытаць',story:'Гісторыя',
  settingsTitle:'Налады',settingsSubtitle:'Кіруйце профілем, бяспекай акаўнта і выглядам сайта.',profile:'Профіль',bio:'Пра сябе',favouriteGenres:'Любімыя жанры',prefsPlaceholder:'Драма, фэнтэзі',saveProfile:'Захаваць профіль',passwordSection:'Пароль',currentPassword:'Бягучы пароль',newPassword:'Новы пароль',confirmNewPassword:'Пацвердзіць новы пароль',changePassword:'Змяніць пароль',nameEmailRequired:'Імя і email абавязковыя.',profileUpdated:'Профіль абноўлены.',currentPasswordWrong:'Бягучы пароль няправільны.',newPasswordShort:'Новы пароль павінен мець не менш за 6 сімвалаў.',newPasswordsMismatch:'Новыя паролі не супадаюць.',passwordChanged:'Пароль зменены.',
  backToStories:'Назад да гісторый',continueStory:'Працягнуць гісторыю',yourParagraph:'Ваш абзац',paragraphPlaceholder:'Напішыце наступны фрагмент...',addImages:'Дадаць выявы',publishParagraph:'Апублікаваць абзац',finishStory:'Завяршыць гісторыю',deleteStory:'Выдаліць гісторыю',delete:'Выдаліць',addComment:'Дадаць каментар',send:'Адправіць',storyChat:'Чат гісторыі',messagePlaceholder:'Паведамленне',noMessages:'Паведамленняў пакуль няма.',storyNotFound:'Гісторыя не знойдзена.',noParagraphs:'Абзацаў пакуль няма. Станьце першым, хто працягне гісторыю.',words:'слоў',onlyCreatorFinish:'Завяршыць гісторыю можа толькі яе стваральнік.',onlyCreatorDelete:'Выдаліць гісторыю можа толькі яе стваральнік.',deleteStoryConfirm:'Выдаліць гэтую гісторыю?',deleteParagraphConfirm:'Выдаліць гэты абзац?',deleteParagraphDenied:'Вы можаце выдаліць толькі свой абзац.',
  tutorialKicker:'Кароткі тутарыял',tutorialWelcomeTitle:'Вітаем',tutorialWelcomeText:'Гэты сайт дазваляе некалькім аўтарам ствараць адну гісторыю разам.',tutorialStoriesTitle:'Гісторыі',tutorialStoriesText:'Адкрыйце “Гісторыі”, каб чытаць, шукаць, далучацца або працягваць гісторыю.',tutorialWritingTitle:'Напісанне',tutorialWritingText:'Унутры гісторыі можна дадаць абзац, выявы, рэакцыі і каментары.',tutorialSettingsTitle:'Налады',tutorialSettingsText:'Абнаўляйце профіль, email і пароль у наладах. Чат заўсёды ў куце старонкі гісторыі.',skip:'Прапусціць',next:'Далей',finish:'Гатова',
  themesTitle:'Студыя тэм',themesSubtitle:'Абярыце зразумелую тэму афармлення.',themePreviewHint:'Націсніце на тэму, каб адразу прымяніць яе.',themeApply:'Выбраць',themeActive:'Актыўная',themeChanged:'Тэма зменена: {theme}.',animatedLabel:'Аніміраваная',staticLabel:'Статычная',themeCompactHint:'Інтэрфейс змяняецца адразу пасля выбару тэмы.',themeListHint:'Кампактны спіс · 2–3 калонкі на шырокім экране',
  guestKicker:'Для новых аўтараў',guestTitle:'Месца, дзе гісторыі пішуць разам',guestText:'Стварыце акаўнт, пачніце сваю гісторыю або працягніце чужую. Сайт аб’ядноўвае напісанне, каментары, рэакцыі, чат, выявы і тэмы ў адной зручнай прасторы.',guestStart:'Стварыць акаўнт бясплатна',guestBookLabel:'Сумесная кніга',guestBookTitle:'Адна гісторыя. Шмат аўтараў.',guestFeaturesTitle:'Што можна рабіць на сайце',guestFeaturesSubtitle:'Адначасова паказваюцца дзве карткі магчымасцяў, яны перагортваюцца аўтаматычна.',guestCtaTitle:'Гатовыя напісаць першы раздзел?',guestCtaText:'Зарэгіструйцеся, каб захаваць профіль, публікаваць абзацы і пісаць разам з іншымі аўтарамі.',guestCreateAccount:'Пачаць пісаць',
  featureWriteTitle:'Пісаць гісторыі',featureWriteText:'Стварайце гісторыю з назвай, жанрам, вокладкай і кароткім апісаннем.',featureCollabTitle:'Пісаць разам',featureCollabText:'Розныя аўтары могуць дадаваць абзацы ў адну гісторыю і будаваць агульны сюжэт.',featureChatTitle:'Чат гісторыі',featureChatText:'Абмяркоўвайце сюжэт у плаваючым чаце, не пакідаючы старонку гісторыі.',featureReactTitle:'Рэакцыі і каментары',featureReactText:'Стаўце рэакцыі на абзацы і пакідайце каментары да канкрэтных фрагментаў.',featureImagesTitle:'Выявы і вокладкі',featureImagesText:'Загружайце вокладкі гісторый і выявы да абзацаў для атмасферы.',featureThemesTitle:'Шмат тэм',featureThemesText:'Выбірайце кніжныя, anime, manga, аніміраваныя і пісьменніцкія тэмы.',featureProfilesTitle:'Профіль і бяспека',featureProfilesText:'Рэдагуйце профіль, email і пароль. Рэгістрацыя для малодшых за 14 гадоў блакуецца.',featureDraftsTitle:'Чарнавікі і зручнасць',featureDraftsText:'Тэкст абзаца захоўваецца лакальна падчас напісання, таму яго складаней выпадкова згубіць.',
  footerAboutTitle:'Пра сайт',footerAboutText:'Сумесныя гісторыі — гэта прастора, дзе некалькі аўтараў могуць пісаць адну гісторыю разам: пачынаць сюжэт, працягваць фрагменты, каментаваць, ставіць рэакцыі і абмяркоўваць ідэі ў чаце гісторыі.',footerNavigationTitle:'Навігацыя',footerContactTitle:'Сувязь',footerContactText:'Па пытаннях, прапановах або падтрымцы пішыце на:',footerPrivacyNote:'Email і пароль профілю не паказваюцца іншым карыстальнікам. Бачна толькі імя профілю.',footerCopyright:'Сумесныя гісторыі',footerAuthors:'Аўтарства: Demian Panov e Inês Silva',
  helpCreate:'Стварае новую гісторыю і адкрывае старонку наладжвання.',helpBrowse:'Адкрывае спіс даступных і завершаных гісторый.',helpSettings:'Адкрывае налады профілю, пароля і тэмы.',helpLanguage:'Змяняе мову інтэрфейсу.',helpTheme:'Адкрывае налады тэм.',helpLogout:'Выходзіць з акаўнта на гэтай прыладзе.',windowsFixButton:'Выправіць усё як было',windowsFoundMessage:'😊 Дзякуй, што знайшлі нашу пасхалку, у будучыні дадамо яшчэ.',winTaskView:'Прагляд задач',winActionCenter:'Цэнтр апавяшчэнняў',winClockLabel:'Гадзіннік Windows'
};

I18N.ko={...I18N.en,
  appTitle:'협업 스토리',tagline:'함께 쓰기',home:'홈',stories:'스토리',create:'만들기',settings:'설정',login:'로그인',register:'가입',exit:'나가기',start:'시작',theme:'테마',language:'언어',
  heroKicker:'모던 스토리 스튜디오',heroTitle:'함께 이야기를 만들어 보세요',heroText:'환영합니다, {name}. 새 이야기를 시작하거나 다른 작가의 아이디어를 이어 쓰고, 완성된 작품을 읽어 보세요.',
  createStory:'스토리 만들기',browseStories:'스토리 보기',readContinue:'읽고 이어쓰기',readContinueText:'열려 있는 이야기를 열고 내 문단을 추가하세요.',startStory:'이야기 시작하기',startStoryText:'제목, 장르, 표지와 짧은 소개를 추가하세요.',yourProfile:'내 프로필',yourProfileText:'아바타, 이메일, 비밀번호와 취향을 변경하세요.',recentStories:'최근 스토리',seeAll:'모두 보기',noStories:'아직 스토리가 없습니다. 첫 이야기를 만들어 보세요.',
  welcomeBack:'다시 오신 것을 환영합니다',signInHelp:'이름 또는 이메일로 로그인하세요.',nameOrEmail:'이름 또는 이메일',password:'비밀번호',noAccount:'계정이 없나요?',createOne:'만들기',wrongLogin:'이름/이메일 또는 비밀번호가 올바르지 않습니다.',
  createAccount:'계정 만들기',createAccountText:'다른 작가들과 함께 이야기를 써 보세요.',name:'이름',email:'이메일',confirmPassword:'비밀번호 확인',dateOfBirth:'생년월일',ageHelp:'이 사이트를 사용하려면 만 14세 이상이어야 합니다.',invalidBirthDate:'올바른 생년월일을 입력하세요.',ageRestricted:'계정을 만들고 사이트에 들어가려면 만 14세 이상이어야 합니다.',alreadyAccount:'이미 계정이 있나요?',fillRequired:'필수 항목을 모두 입력하세요.',passwordsDoNotMatch:'비밀번호가 일치하지 않습니다.',emailUsed:'이미 사용 중인 이메일입니다.',underAgeBlocked:'만 14세 미만입니다. 가입할 수 없습니다 — 만 14세가 되면 다시 와 주세요.',
  createPageTitle:'스토리 만들기',createPageText:'간단하게 시작하세요. 명확한 아이디어 하나면 다른 사람들이 참여할 수 있습니다.',title:'제목',genre:'장르',description:'설명',descriptionPlaceholder:'이 이야기는 무엇에 관한 것인가요?',createAndOpen:'만들고 열기',coverImage:'표지 이미지',coverAdd:'클릭해서 표지 추가',coverHelp:'표지는 이야기를 진짜 책처럼 보이게 합니다.',titleRequired:'제목은 필수입니다.',coverPreview:'표지 미리보기',
  storiesTitle:'스토리',storiesSubtitle:'이야기를 찾아 계속 써 보세요.',newStory:'새 스토리',searchPlaceholder:'제목 또는 설명으로 검색',allGenres:'모든 장르',available:'참여 가능',completed:'완성됨',nothingFound:'찾은 결과가 없습니다.',noDescription:'설명 없음',paragraphs:'문단',writers:'작가',open:'열기',read:'읽기',story:'스토리',
  settingsTitle:'설정',settingsSubtitle:'프로필, 계정 보안과 사이트 테마를 관리하세요.',profile:'프로필',bio:'소개',favouriteGenres:'좋아하는 장르',prefsPlaceholder:'드라마, 판타지',saveProfile:'프로필 저장',passwordSection:'비밀번호',currentPassword:'현재 비밀번호',newPassword:'새 비밀번호',confirmNewPassword:'새 비밀번호 확인',changePassword:'비밀번호 변경',nameEmailRequired:'이름과 이메일은 필수입니다.',profileUpdated:'프로필이 업데이트되었습니다.',currentPasswordWrong:'현재 비밀번호가 올바르지 않습니다.',newPasswordShort:'새 비밀번호는 최소 6자 이상이어야 합니다.',newPasswordsMismatch:'새 비밀번호가 일치하지 않습니다.',passwordChanged:'비밀번호가 변경되었습니다.',
  backToStories:'스토리로 돌아가기',continueStory:'이야기 이어쓰기',yourParagraph:'내 문단',paragraphPlaceholder:'다음 문단을 작성하세요...',addImages:'이미지 추가',publishParagraph:'문단 게시',finishStory:'스토리 끝내기',deleteStory:'스토리 삭제',delete:'삭제',addComment:'댓글 추가',send:'보내기',storyChat:'스토리 채팅',messagePlaceholder:'메시지',noMessages:'아직 메시지가 없습니다.',storyNotFound:'스토리를 찾을 수 없습니다.',noParagraphs:'아직 문단이 없습니다. 첫 문단을 써 보세요.',words:'단어',onlyCreatorFinish:'스토리 작성자만 끝낼 수 있습니다.',onlyCreatorDelete:'스토리 작성자만 삭제할 수 있습니다.',deleteStoryConfirm:'이 스토리를 삭제할까요?',deleteParagraphConfirm:'이 문단을 삭제할까요?',deleteParagraphDenied:'자신의 문단만 삭제할 수 있습니다.',
  tutorialKicker:'빠른 튜토리얼',tutorialWelcomeTitle:'환영합니다',tutorialWelcomeText:'이 사이트에서는 여러 작가가 하나의 이야기를 함께 만들 수 있습니다.',tutorialStoriesTitle:'스토리',tutorialStoriesText:'“스토리”를 열어 읽고, 검색하고, 참여하거나 이어 써 보세요.',tutorialWritingTitle:'쓰기',tutorialWritingText:'스토리 안에서 문단을 추가하고 이미지, 반응, 댓글을 남길 수 있습니다.',tutorialSettingsTitle:'설정',tutorialSettingsText:'설정에서 프로필, 이메일, 비밀번호를 업데이트하세요. 채팅은 스토리 페이지 구석에 있습니다.',skip:'건너뛰기',next:'다음',finish:'완료',
  themesTitle:'테마 스튜디오',themesSubtitle:'읽기 쉬운 시각 테마를 선택하세요.',themePreviewHint:'테마를 누르면 바로 적용됩니다.',themeApply:'선택',themeActive:'적용됨',themeChanged:'테마가 변경되었습니다: {theme}.',animatedLabel:'애니메이션',staticLabel:'고정',themeCompactHint:'테마를 선택하면 인터페이스가 즉시 바뀝니다.',themeListHint:'컴팩트 목록 · 넓은 화면에서는 2–3열',
  guestKicker:'새 작가를 위한 공간',guestTitle:'함께 이야기를 쓰는 곳',guestText:'계정을 만들고 내 이야기를 시작하거나 다른 사람의 이야기를 이어 쓰세요. 작성, 댓글, 반응, 채팅, 이미지와 테마가 한 공간에 모여 있습니다.',guestStart:'무료 계정 만들기',guestBookLabel:'공동의 책',guestBookTitle:'하나의 이야기. 여러 작가.',guestFeaturesTitle:'사이트에서 할 수 있는 것',guestFeaturesSubtitle:'기능 카드가 한 번에 두 개씩 표시되고 자동으로 넘어갑니다.',guestCtaTitle:'첫 장을 쓸 준비가 되었나요?',guestCtaText:'가입하면 프로필을 저장하고 문단을 게시하며 다른 작가들과 함께 쓸 수 있습니다.',guestCreateAccount:'쓰기 시작하기',
  featureWriteTitle:'이야기 쓰기',featureWriteText:'제목, 장르, 표지와 짧은 설명이 있는 스토리를 만드세요.',featureCollabTitle:'함께 쓰기',featureCollabText:'여러 작가가 하나의 이야기에 문단을 추가하고 공동 줄거리를 만들 수 있습니다.',featureChatTitle:'스토리 채팅',featureChatText:'스토리 페이지를 떠나지 않고 플로팅 채팅에서 줄거리를 논의하세요.',featureReactTitle:'반응과 댓글',featureReactText:'문단에 반응을 남기고 특정 부분에 댓글을 달 수 있습니다.',featureImagesTitle:'이미지와 표지',featureImagesText:'분위기를 위해 스토리 표지와 문단 이미지를 업로드하세요.',featureThemesTitle:'다양한 테마',featureThemesText:'책, anime, manga, 애니메이션, 작가풍 테마를 선택하세요.',featureProfilesTitle:'프로필과 보안',featureProfilesText:'프로필, 이메일, 비밀번호를 편집하세요. 만 14세 미만은 가입이 차단됩니다.',featureDraftsTitle:'초안과 편의성',featureDraftsText:'작성 중인 문단은 로컬에 저장되어 실수로 잃어버릴 가능성이 줄어듭니다.',
  footerAboutTitle:'사이트 소개',footerAboutText:'협업 스토리는 여러 작가가 하나의 이야기를 함께 쓸 수 있는 공간입니다. 줄거리를 시작하고, 문단을 이어 쓰고, 댓글과 반응을 남기며 스토리 채팅에서 아이디어를 논의할 수 있습니다.',footerNavigationTitle:'탐색',footerContactTitle:'연락처',footerContactText:'질문, 제안 또는 지원은 다음 이메일로 보내 주세요:',footerPrivacyNote:'프로필 이메일과 비밀번호는 다른 사용자에게 표시되지 않습니다. 프로필 이름만 보입니다.',footerCopyright:'협업 스토리',footerAuthors:'제작: Demian Panov e Inês Silva',
  helpCreate:'새 스토리를 만들고 설정 페이지를 엽니다.',helpBrowse:'참여 가능하거나 완료된 스토리 목록을 엽니다.',helpSettings:'프로필, 비밀번호와 테마 설정을 엽니다.',helpLanguage:'인터페이스 언어를 변경합니다.',helpTheme:'테마 설정을 엽니다.',helpLogout:'이 기기에서 계정에서 로그아웃합니다.',windowsFixButton:'원래대로 되돌리기',windowsFoundMessage:'😊 이스터에그를 찾아 주셔서 감사합니다. 앞으로 더 추가하겠습니다.',winTaskView:'작업 보기',winActionCenter:'알림 센터',winClockLabel:'Windows 시계'
};

(function reorderLanguages(){
  const order=['en','pt','es','fr','de','it','ru','be','uk','ko','ja','zh','ar','el','da','fi'];
  const old={...LANGS};
  Object.keys(LANGS).forEach(k=>delete LANGS[k]);
  order.forEach(k=>{ if(old[k]) LANGS[k]=old[k]; });
  Object.keys(old).filter(k=>!order.includes(k)).sort().forEach(k=>LANGS[k]=old[k]);
})();

function logoMarkup(cls='site-logo-img'){
  return `<img class="${cls}" src="assets/img/site-logo-icon.png" alt="${esc(t('appTitle'))}">`;
}

function nav(){
  const u=currentUser();
  const p=pageName();
  const logged=`<a class="nav-link ${p==='index.html'?'active':''}" href="index.html" data-help="${esc(t('home'))}">${icon('house-door')}<span>${t('home')}</span></a><a class="nav-link ${p==='stories.html'?'active':''}" href="stories.html" data-help="${esc(t('helpBrowse'))}">${icon('book')}<span>${t('stories')}</span></a><a class="nav-link ${p==='create.html'?'active':''}" href="create.html" data-help="${esc(t('helpCreate'))}">${icon('pen')}<span>${t('create')}</span></a><a class="nav-link ${p==='settings.html'?'active':''}" href="settings.html" data-help="${esc(t('helpSettings'))}">${icon('gear')}<span>${t('settings')}</span></a>`;
  const guest=`<a class="nav-link ${p==='login.html'?'active':''}" href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a><a class="nav-link ${p==='register.html'?'active':''}" href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;
  const langOptions=Object.entries(LANGS).map(([k,v])=>`<button class="lang-option ${k===lang()?'active':''}" data-lang="${k}"><span>${flagIcon(k)}</span><strong>${v.label}</strong><span class="muted small">${v.name||''}</span></button>`).join('');
  return `<header class="nav"><div class="container nav-inner"><a class="brand" href="index.html"><div class="brand-mark logo-mark">${logoMarkup()}</div><div class="brand-name"><strong>${t('appTitle')}</strong><br><span class="muted small">${t('tagline')}</span></div></a><nav class="nav-links">${u?logged:guest}</nav><div class="nav-actions"><div class="lang-select"><button class="icon-btn lang-toggle" id="langBtn" title="${t('language')}" data-help="${esc(t('helpLanguage'))}"><span id="langFlag">${flagIcon(lang())}</span><span id="langLabel">${LANGS[lang()]?.label||'EN'}</span><i class="bi bi-chevron-down"></i></button><div class="lang-menu hidden" id="langMenu">${langOptions}</div></div><button class="icon-btn" id="themeBtn" title="${t('theme')}" data-help="${esc(t('helpTheme'))}">${icon('palette2')}</button>${u?`${avatar(u)}<button class="btn ghost" id="logoutBtn" data-help="${esc(t('helpLogout'))}">${icon('box-arrow-right')}<span>${t('exit')}</span></button>`:`<a class="btn primary" href="register.html">${icon('stars')}<span>${t('start')}</span></a>`}</div></div></header>`;
}

function siteFooterHTML(){
  const u=currentUser();
  const navLinks = u
    ? `<a href="index.html">${icon('house-door')}<span>${t('home')}</span></a>
       <a href="stories.html">${icon('book')}<span>${t('stories')}</span></a>
       <a href="create.html">${icon('pen')}<span>${t('create')}</span></a>
       <a href="settings.html">${icon('gear')}<span>${t('settings')}</span></a>`
    : `<a href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a>
       <a href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;
  return `<footer id="siteFooter" class="site-footer">
    <div class="container site-footer-inner">
      <section class="site-footer-card footer-about">
        <div class="footer-mark logo-mark">${logoMarkup()}</div>
        <div>
          <h2>${t('footerAboutTitle')}</h2>
          <p>${t('footerAboutText')}</p>
          <p class="footer-note-line">${icon('shield-check')}<span>${t('footerPrivacyNote')}</span></p>
        </div>
      </section>
      <section class="site-footer-card">
        <h2>${t('footerNavigationTitle')}</h2>
        <nav class="footer-links">${navLinks}</nav>
      </section>
      <section class="site-footer-card">
        <h2>${t('footerContactTitle')}</h2>
        <p>${t('footerContactText')}</p>
        <a class="footer-mail" href="mailto:${SITE_CONTACT_EMAIL}">${icon('envelope-at')}<span>${SITE_CONTACT_EMAIL}</span></a>
      </section>
    </div>
    <div class="container site-footer-bottom">
      <span>© ${new Date().getFullYear()} ${t('footerCopyright')}</span>
      <span>${t('footerAuthors')}</span>
      <span>${SITE_CONTACT_EMAIL}</span>
    </div>
  </footer>`;
}


/* ===== ver46 registration inline validation ===== */
Object.assign(I18N.en||{}, {
  elderlyAgeBlocked:'Dear grandfather/grandmother, at this age it is harmful to sit at the computer. Please rest.',
  emailUsedInline:'This email is already used.',
  registrationBlockedByAge:'Registration is blocked because of the selected age.'
});
Object.assign(I18N.pt||{}, {
  elderlyAgeBlocked:'Estimado avô/estimada avó, nesta idade faz mal estar sentado ao computador. Descanse.',
  emailUsedInline:'Este email já está a ser usado.',
  registrationBlockedByAge:'O registo está bloqueado por causa da idade indicada.'
});
Object.assign(I18N.ru||{}, {
  elderlyAgeBlocked:'Уважаемый(-ая) дедушка (бабушка), вам вредно в таком возрасте сидеть за компьютером, отдохните',
  emailUsedInline:'Почта уже используется.',
  registrationBlockedByAge:'Регистрация заблокирована из-за указанного возраста.'
});
Object.assign(I18N.uk||{}, {
  elderlyAgeBlocked:'Шановний(-а) дідусю (бабусю), у такому віці шкідливо сидіти за комп’ютером, відпочиньте.',
  emailUsedInline:'Ця пошта вже використовується.',
  registrationBlockedByAge:'Реєстрацію заблоковано через вказаний вік.'
});
Object.assign(I18N.be||{}, {
  elderlyAgeBlocked:'Паважаны(-ая) дзядуля (бабуля), у такім узросце шкодна сядзець за камп’ютарам, адпачніце.',
  emailUsedInline:'Гэтая пошта ўжо выкарыстоўваецца.',
  registrationBlockedByAge:'Рэгістрацыя заблакіравана з-за пазначанага ўзросту.'
});
Object.assign(I18N.ko||{}, {
  elderlyAgeBlocked:'존경하는 할아버지/할머니, 이 연세에는 컴퓨터 앞에 오래 앉아 있으면 해로우니 쉬어 주세요.',
  emailUsedInline:'이미 사용 중인 이메일입니다.',
  registrationBlockedByAge:'선택한 나이 때문에 가입이 차단되었습니다.'
});
Object.assign(I18N.es||{}, {
  elderlyAgeBlocked:'Estimado abuelo/abuela, a esta edad es perjudicial estar sentado frente al ordenador. Descanse.',
  emailUsedInline:'Este email ya está en uso.',
  registrationBlockedByAge:'El registro está bloqueado por la edad indicada.'
});
Object.assign(I18N.fr||{}, {
  elderlyAgeBlocked:'Cher grand-père / chère grand-mère, à cet âge il vaut mieux éviter de rester devant l’ordinateur. Reposez-vous.',
  emailUsedInline:'Cet email est déjà utilisé.',
  registrationBlockedByAge:'L’inscription est bloquée à cause de l’âge indiqué.'
});
Object.assign(I18N.de||{}, {
  elderlyAgeBlocked:'Lieber Opa / liebe Oma, in diesem Alter ist langes Sitzen am Computer ungesund. Ruhen Sie sich aus.',
  emailUsedInline:'Diese E-Mail wird bereits verwendet.',
  registrationBlockedByAge:'Die Registrierung ist wegen des angegebenen Alters gesperrt.'
});
Object.assign(I18N.it||{}, {
  elderlyAgeBlocked:'Caro nonno / cara nonna, a questa età stare al computer fa male. Riposati.',
  emailUsedInline:'Questa email è già usata.',
  registrationBlockedByAge:'La registrazione è bloccata a causa dell’età indicata.'
});
Object.assign(I18N.ja||{}, {
  elderlyAgeBlocked:'おじいさま／おばあさま、その年齢で長時間パソコンに向かうのは体によくありません。休んでください。',
  emailUsedInline:'このメールはすでに使用されています。',
  registrationBlockedByAge:'選択された年齢のため登録できません。'
});
Object.assign(I18N.zh||{}, {
  elderlyAgeBlocked:'尊敬的爷爷/奶奶，这个年龄长时间坐在电脑前不太好，请休息一下。',
  emailUsedInline:'该邮箱已被使用。',
  registrationBlockedByAge:'由于所选年龄，注册已被阻止。'
});
Object.assign(I18N.ar||{}, {
  elderlyAgeBlocked:'عزيزي الجد / عزيزتي الجدة، في هذا العمر الجلوس أمام الكمبيوتر قد يكون مضرًا. خذ قسطًا من الراحة.',
  emailUsedInline:'هذا البريد الإلكتروني مستخدم بالفعل.',
  registrationBlockedByAge:'تم حظر التسجيل بسبب العمر المحدد.'
});
Object.assign(I18N.da||{}, {
  elderlyAgeBlocked:'Kære bedstefar/bedstemor, i den alder er det ikke sundt at sidde ved computeren. Hvil dig.',
  emailUsedInline:'Denne email er allerede i brug.',
  registrationBlockedByAge:'Registrering er blokeret på grund af den valgte alder.'
});
Object.assign(I18N.fi||{}, {
  elderlyAgeBlocked:'Hyvä isoisä/isoäiti, tässä iässä tietokoneella istuminen on haitallista. Lepää hieman.',
  emailUsedInline:'Tämä sähköposti on jo käytössä.',
  registrationBlockedByAge:'Rekisteröityminen on estetty valitun iän vuoksi.'
});
Object.assign(I18N.el||{}, {
  elderlyAgeBlocked:'Αγαπητέ παππού / αγαπητή γιαγιά, σε αυτή την ηλικία δεν κάνει καλό να κάθεστε στον υπολογιστή. Ξεκουραστείτε.',
  emailUsedInline:'Αυτό το email χρησιμοποιείται ήδη.',
  registrationBlockedByAge:'Η εγγραφή έχει μπλοκαριστεί λόγω της ηλικίας που δηλώθηκε.'
});


/* ===== ver48 cleanup text + advanced windows simulator ===== */
Object.assign(I18N.en,{footerAboutText:'Write together, continue stories, react and chat in one place.',themeCompactHint:'Choose a look for the site.',chooseTheme:'Themes',themeListHint:'',winWindowClose:'Close',winWindowHide:'Hide'});
Object.assign(I18N.ru||{},{footerAboutText:'Пишите вместе, продолжайте истории, ставьте реакции и общайтесь в одном месте.',themeCompactHint:'Выберите оформление сайта.',chooseTheme:'Темы',themeListHint:'',winWindowClose:'Закрыть',winWindowHide:'Скрыть'});
Object.assign(I18N.pt||{},{footerAboutText:'Escreve em conjunto, continua histórias, reage e conversa num só lugar.',themeCompactHint:'Escolhe o visual do site.',chooseTheme:'Temas',themeListHint:'',winWindowClose:'Fechar',winWindowHide:'Ocultar'});

function isWinEmbedMode(){ return new URLSearchParams(location.search).get('winembed')==='1'; }
document.addEventListener('DOMContentLoaded',()=>{
  if(isWinEmbedMode()){
    document.body.classList.add('window-embed-body');
    document.documentElement.classList.remove('win10-simulator');
    qs('#win10DesktopLayer')?.remove();
    qs('.nav')?.remove();
    qs('#siteFooter')?.remove();
  }
});

function winAppTitleByUrl(url){
  try{
    const u=new URL(url,location.href); const p=u.pathname.split('/').pop()||'index.html';
    if(p==='index.html') return t('home');
    if(p==='stories.html') return t('stories');
    if(p==='create.html') return t('create');
    if(p==='settings.html') return t('settings');
    if(p==='story.html') return t('story');
    if(p==='login.html') return t('login');
    if(p==='register.html') return t('register');
    return document.title||t('appTitle');
  }catch(_){ return document.title||t('appTitle'); }
}
function winUrlForFrame(url){
  const u=new URL(url,location.href);
  if(u.origin!==location.origin || !/\.html$/i.test(u.pathname)) return null;
  u.searchParams.set('winembed','1');
  return u.pathname + '?' + u.searchParams.toString();
}
function winUrlKey(url){
  const u=new URL(url,location.href); u.searchParams.delete('winembed');
  return u.pathname + '?' + u.searchParams.toString();
}
function shouldOpenAsWinWindow(href){
  if(!isWindowsSimulatorActive() || isWinEmbedMode()) return false;
  if(!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return false;
  try{ const u=new URL(href,location.href); return u.origin===location.origin && /\.html$/i.test(u.pathname); }catch(_){ return false; }
}
function ensureWinDesktopShell(){
  if(!isWindowsSimulatorActive() || isWinEmbedMode()) return null;
  let layer=qs('#win10DesktopLayer');
  if(!layer) return null;
  if(!qs('#win10WindowHost')) layer.insertAdjacentHTML('beforeend','<div id="win10WindowHost" class="win10-window-host"></div>');
  let taskHost=qs('#win10TaskbarApps');
  const navLinks=qs('.nav-links');
  if(navLinks && !taskHost){
    taskHost=document.createElement('div');
    taskHost.id='win10TaskbarApps';
    taskHost.className='win10-taskbar-apps';
    navLinks.appendChild(taskHost);
  }
  if(qs('.brand') && !qs('#win10StartBtnVisual')) qs('.brand').setAttribute('id','win10StartBtnVisual');
  return qs('#win10WindowHost');
}
let __winZ = 120;
let __winCounter = 0;
function focusWinWindow(el){
  qsa('.win10-window').forEach(w=>w.classList.remove('active'));
  qsa('.win10-task-item').forEach(w=>w.classList.remove('active'));
  if(!el) return;
  el.classList.add('active');
  el.style.zIndex=String(++__winZ);
  const task=qs(`.win10-task-item[data-window-id="${el.dataset.windowId}"]`);
  task?.classList.add('active');
}
function makeWinWindow(url,title){
  const host=ensureWinDesktopShell();
  if(!host) return null;
  const key=winUrlKey(url);
  const existing=[...qsa('.win10-window')].find(w=>w.dataset.windowKey===key);
  if(existing){ existing.classList.remove('hidden'); focusWinWindow(existing); return existing; }
  const frameSrc=winUrlForFrame(url); if(!frameSrc){ location.href=url; return null; }
  const id='win-window-'+(++__winCounter);
  const count=qsa('.win10-window').length;
  const left=90 + (count%4)*32; const top=68 + (count%4)*28;
  const el=document.createElement('section');
  el.className='win10-window active';
  el.dataset.windowId=id; el.dataset.windowKey=key;
  el.style.left=left+'px'; el.style.top=top+'px';
  el.innerHTML=`<div class="win10-window-bar"><div class="win10-window-title"><img src="assets/img/site-logo-icon.png" alt=""><span>${esc(title||winAppTitleByUrl(url))}</span></div><div class="win10-window-actions"><button type="button" data-win-hide title="${esc(t('winWindowHide'))}">—</button><button type="button" data-win-close title="${esc(t('winWindowClose'))}">×</button></div></div><iframe src="${frameSrc}" loading="lazy"></iframe>`;
  host.appendChild(el);
  const taskHost=qs('#win10TaskbarApps');
  if(taskHost){
    const btn=document.createElement('button');
    btn.type='button'; btn.className='win10-task-item active'; btn.dataset.windowId=id;
    btn.innerHTML=`<img src="assets/img/site-logo-icon.png" alt=""><span>${esc(title||winAppTitleByUrl(url))}</span>`;
    taskHost.appendChild(btn);
    btn.addEventListener('click',()=>{
      if(el.classList.contains('hidden')){ el.classList.remove('hidden'); focusWinWindow(el); }
      else if(el.classList.contains('active')){ el.classList.add('hidden'); btn.classList.remove('active'); }
      else focusWinWindow(el);
    });
  }
  el.addEventListener('mousedown',()=>focusWinWindow(el));
  el.querySelector('[data-win-close]')?.addEventListener('click',()=>{ qs(`.win10-task-item[data-window-id="${id}"]`)?.remove(); el.remove(); });
  el.querySelector('[data-win-hide]')?.addEventListener('click',()=>{ el.classList.add('hidden'); qs(`.win10-task-item[data-window-id="${id}"]`)?.classList.remove('active'); });
  const bar=el.querySelector('.win10-window-bar');
  bar?.addEventListener('mousedown',ev=>{
    if(ev.target.closest('button')) return;
    focusWinWindow(el);
    const rect=el.getBoundingClientRect();
    const startX=ev.clientX, startY=ev.clientY, startL=rect.left, startT=rect.top;
    function onMove(e){
      const maxL=Math.max(10, window.innerWidth - el.offsetWidth - 10);
      const maxT=Math.max(10, window.innerHeight - 90);
      const nextL=Math.min(maxL, Math.max(10, startL + e.clientX - startX));
      const nextT=Math.min(maxT, Math.max(10, startT + e.clientY - startY));
      el.style.left=nextL+'px'; el.style.top=nextT+'px';
    }
    function onUp(){ document.removeEventListener('mousemove',onMove); document.removeEventListener('mouseup',onUp); }
    document.addEventListener('mousemove',onMove); document.addEventListener('mouseup',onUp);
  });
  focusWinWindow(el);
  return el;
}
function openCurrentPageAsWinWindow(){
  if(isWinEmbedMode() || !isWindowsSimulatorActive()) return;
  if(qsa('.win10-window').length) return;
  makeWinWindow(location.pathname + location.search, winAppTitleByUrl(location.href));
}
function bindWinWindowNavigation(){
  if(window.__winWindowNavBound) return; window.__winWindowNavBound=true;
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a || e.defaultPrevented) return;
    if(e.metaKey || e.ctrlKey || e.shiftKey || a.target==='_blank') return;
    const href=a.getAttribute('href');
    if(!shouldOpenAsWinWindow(href)) return;
    e.preventDefault();
    const title=(a.textContent||'').trim() || winAppTitleByUrl(href);
    if(a.closest('#win10StartMenu')) qs('#win10StartMenu')?.classList.add('hidden');
    makeWinWindow(href,title);
  });
}
const __prevMountWindowsSimulatorVer48 = mountWindowsSimulator;
mountWindowsSimulator = function(){
  __prevMountWindowsSimulatorVer48();
  if(isWinEmbedMode()) return;
  ensureWinDesktopShell();
  bindWinWindowNavigation();
  document.body.classList.toggle('win10-host-mode',isWindowsSimulatorActive());
  const icons=qs('.win10-desktop-icons');
  if(icons){
    icons.querySelectorAll('.win10-shortcut-icon').forEach((slot,i)=>{
      if(slot.querySelector('img')) return;
      const label=slot.parentElement?.querySelector('.win10-shortcut-label')?.textContent||'';
      slot.innerHTML='<img src="assets/img/site-logo-icon.png" alt="">';
      if(slot.parentElement?.dataset.kind==='folder') slot.innerHTML='<i class="bi bi-journal-richtext"></i>';
      if(slot.parentElement?.dataset.kind==='gear') slot.innerHTML='<i class="bi bi-gear-fill"></i>';
      if(slot.parentElement?.dataset.kind==='file') slot.innerHTML='<i class="bi bi-pencil-square"></i>';
    });
  }
  openCurrentPageAsWinWindow();
};
const __prevUpdateWindowsSimulatorVisibilityVer48 = updateWindowsSimulatorVisibility;
updateWindowsSimulatorVisibility = function(){
  __prevUpdateWindowsSimulatorVisibilityVer48();
  const active=isWindowsSimulatorActive() && !isWinEmbedMode();
  document.body.classList.toggle('win10-host-mode',active);
  if(active){ ensureWinDesktopShell(); bindWinWindowNavigation(); openCurrentPageAsWinWindow(); }
};


/* ===== ver49 comment/reaction labels ===== */
Object.assign(I18N.en,{noCommentsYet:'No comments yet.',helpReactionMenu:'Choose a reaction.'});
Object.assign(I18N.ru||{},{noCommentsYet:'Комментариев пока нет.',helpReactionMenu:'Выберите реакцию.'});
Object.assign(I18N.pt||{},{noCommentsYet:'Ainda não há comentários.',helpReactionMenu:'Escolhe uma reação.'});
Object.assign(I18N.uk||{},{noCommentsYet:'Коментарів поки немає.',helpReactionMenu:'Виберіть реакцію.'});
Object.assign(I18N.be||{},{noCommentsYet:'Каментарыяў пакуль няма.',helpReactionMenu:'Выберыце рэакцыю.'});
Object.assign(I18N.ko||{},{noCommentsYet:'아직 댓글이 없습니다.',helpReactionMenu:'반응을 선택하세요.'});

/* ===== ver50 instant UX fixes, Windows cleanup, local test delete ===== */
Object.assign(I18N.en,{delAllTitle:'Local test reset',delAllText:'This deletes local test data from this browser only. Type delall and confirm.',delAllType:'Type delall',delAllConfirm:'I understand and confirm deletion',delAllKeepAccounts:'Keep accounts',delAllKeepStories:'Keep stories, comments and reactions',delAllKeepSettings:'Keep language, theme and tutorial settings',delAllDelete:'Delete selected data',delAllCancel:'Cancel',delAllDone:'Local data was deleted.'});
Object.assign(I18N.ru||{},{delAllTitle:'Локальная тестовая очистка',delAllText:'Это удалит локальные тестовые данные только в этом браузере. Напиши delall и подтверди.',delAllType:'Напиши delall',delAllConfirm:'Я понимаю и точно подтверждаю удаление',delAllKeepAccounts:'Оставить аккаунты',delAllKeepStories:'Оставить истории, комментарии и реакции',delAllKeepSettings:'Оставить язык, тему и туториал',delAllDelete:'Удалить выбранные данные',delAllCancel:'Отмена',delAllDone:'Локальные данные удалены.'});
Object.assign(I18N.pt||{},{delAllTitle:'Limpeza local de teste',delAllText:'Isto elimina dados locais de teste apenas neste navegador. Escreve delall e confirma.',delAllType:'Escreve delall',delAllConfirm:'Compreendo e confirmo a eliminação',delAllKeepAccounts:'Manter contas',delAllKeepStories:'Manter histórias, comentários e reações',delAllKeepSettings:'Manter idioma, tema e tutorial',delAllDelete:'Eliminar dados selecionados',delAllCancel:'Cancelar',delAllDone:'Dados locais eliminados.'});

function removeWindowsSimulatorUI(){
  document.documentElement.classList.remove('win10-simulator','windows-mode');
  document.body?.classList.remove('win10-host-mode','win10-dragging','windows-easter-flash');
  qs('#win10DesktopLayer')?.remove();
  qs('#win10WindowHost')?.remove();
  qs('#win10TaskbarApps')?.remove();
  qs('#win10TaskView')?.remove();
  qs('#win10ActionCenter')?.remove();
  qs('#win10Clock')?.remove();
  qs('.win10-drag-shield')?.remove();
}
function cleanWindowsExtraButtons(){qs('#win10TaskView')?.remove();qs('#win10ActionCenter')?.remove()}
const __ver50PreviousSetTheme=typeof setTheme==='function'?setTheme:null;
if(__ver50PreviousSetTheme){
  setTheme=function(themeId){
    __ver50PreviousSetTheme(themeId);
    if(themeId!=='windows-10' && currentTheme()!=='windows-10') removeWindowsSimulatorUI();
    cleanWindowsExtraButtons();
  };
}
const __ver50PrevUpdateWinVisibility=typeof updateWindowsSimulatorVisibility==='function'?updateWindowsSimulatorVisibility:null;
if(__ver50PrevUpdateWinVisibility){
  updateWindowsSimulatorVisibility=function(){
    __ver50PrevUpdateWinVisibility();
    if(!isWindowsSimulatorActive()) removeWindowsSimulatorUI();
    else cleanWindowsExtraButtons();
  };
}

function ensureWinDragShield(){
  let sh=qs('.win10-drag-shield');
  if(!sh){sh=document.createElement('div');sh.className='win10-drag-shield';document.body.appendChild(sh)}
  return sh;
}
function winClamp(v,min,max){return Math.min(Math.max(v,min),max)}
if(typeof makeWinWindow==='function'){
  makeWinWindow=function(url,title){
    const host=ensureWinDesktopShell();
    if(!host)return null;
    const key=winUrlKey(url);
    const existing=[...qsa('.win10-window')].find(w=>w.dataset.windowKey===key);
    if(existing){existing.classList.remove('hidden');focusWinWindow(existing);return existing}
    const frameSrc=winUrlForFrame(url);if(!frameSrc){location.href=url;return null}
    const id='win-window-'+(++__winCounter);
    const count=qsa('.win10-window').length;
    const left=90+(count%4)*32,top=68+(count%4)*28;
    const el=document.createElement('section');
    el.className='win10-window active';el.dataset.windowId=id;el.dataset.windowKey=key;el.style.left=left+'px';el.style.top=top+'px';
    el.innerHTML=`<div class="win10-window-bar"><div class="win10-window-title"><img src="assets/img/site-logo-icon.png" alt=""><span>${esc(title||winAppTitleByUrl(url))}</span></div><div class="win10-window-actions"><button type="button" data-win-hide title="${esc(t('winWindowHide')||'Hide')}">—</button><button type="button" data-win-close title="${esc(t('winWindowClose')||'Close')}">×</button></div></div><iframe src="${frameSrc}" loading="lazy"></iframe>`;
    host.appendChild(el);
    const taskHost=qs('#win10TaskbarApps');
    if(taskHost){
      const btn=document.createElement('button');btn.type='button';btn.className='win10-task-item active';btn.dataset.windowId=id;btn.innerHTML=`<img src="assets/img/site-logo-icon.png" alt=""><span>${esc(title||winAppTitleByUrl(url))}</span>`;taskHost.appendChild(btn);
      btn.addEventListener('click',()=>{if(el.classList.contains('hidden')){el.classList.remove('hidden');focusWinWindow(el)}else if(el.classList.contains('active')){el.classList.add('hidden');btn.classList.remove('active')}else focusWinWindow(el)});
    }
    el.addEventListener('mousedown',()=>focusWinWindow(el));
    el.querySelector('[data-win-close]')?.addEventListener('click',()=>{qs(`.win10-task-item[data-window-id="${id}"]`)?.remove();el.remove()});
    el.querySelector('[data-win-hide]')?.addEventListener('click',()=>{el.classList.add('hidden');qs(`.win10-task-item[data-window-id="${id}"]`)?.classList.remove('active')});
    const bar=el.querySelector('.win10-window-bar');
    bar?.addEventListener('pointerdown',ev=>{
      if(ev.target.closest('button'))return;
      ev.preventDefault();
      focusWinWindow(el);
      const shield=ensureWinDragShield();document.body.classList.add('win10-dragging');shield.style.display='block';
      const rect=el.getBoundingClientRect();
      const startX=ev.clientX,startY=ev.clientY,startL=rect.left,startT=rect.top;
      let dragging=true;
      function onMove(e){if(!dragging)return;const maxL=Math.max(10,window.innerWidth-el.offsetWidth-10);const maxT=Math.max(10,window.innerHeight-el.offsetHeight-58);el.style.left=winClamp(startL+e.clientX-startX,10,maxL)+'px';el.style.top=winClamp(startT+e.clientY-startY,10,maxT)+'px'}
      function onUp(){dragging=false;document.body.classList.remove('win10-dragging');shield.style.display='none';document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerup',onUp);document.removeEventListener('pointercancel',onUp)}
      document.addEventListener('pointermove',onMove);document.addEventListener('pointerup',onUp);document.addEventListener('pointercancel',onUp);
    });
    focusWinWindow(el);cleanWindowsExtraButtons();return el;
  };
}
const __ver50PrevMountWindowsSimulator=typeof mountWindowsSimulator==='function'?mountWindowsSimulator:null;
if(__ver50PrevMountWindowsSimulator){
  mountWindowsSimulator=function(){__ver50PrevMountWindowsSimulator();cleanWindowsExtraButtons();ensureWinDragShield()};
}

function openDelAllModal(){
  if(qs('#delallModal'))return;
  const box=document.createElement('div');box.id='delallModal';box.className='delall-modal-backdrop';
  box.innerHTML=`<section class="delall-modal"><h2><i class="bi bi-trash3"></i>${t('delAllTitle')}</h2><p>${t('delAllText')}</p><input id="delallInput" class="input" placeholder="${t('delAllType')}"><div class="delall-checks"><label><input id="keepAccounts" type="checkbox">${t('delAllKeepAccounts')}</label><label><input id="keepStories" type="checkbox">${t('delAllKeepStories')}</label><label><input id="keepSettings" type="checkbox">${t('delAllKeepSettings')}</label></div><div class="delall-confirm"><label><input id="delallConfirm" type="checkbox">${t('delAllConfirm')}</label></div><div class="delall-modal-actions"><button id="delallCancel" class="btn soft" type="button">${t('delAllCancel')}</button><button id="delallDo" class="btn danger" type="button" disabled>${t('delAllDelete')}</button></div></section>`;
  document.body.appendChild(box);
  const input=box.querySelector('#delallInput'),confirm=box.querySelector('#delallConfirm'),del=box.querySelector('#delallDo');
  function validate(){del.disabled=!(input.value.trim().toLowerCase()==='delall'&&confirm.checked)}
  input.addEventListener('input',validate);confirm.addEventListener('change',validate);
  box.querySelector('#delallCancel').onclick=()=>box.remove();
  del.onclick=()=>{
    const keepAccounts=box.querySelector('#keepAccounts').checked,keepStories=box.querySelector('#keepStories').checked,keepSettings=box.querySelector('#keepSettings').checked;
    const settingsKeep=new Set(['lang','theme','siteTheme','tutorialSeen']);
    if(!keepAccounts){localStorage.removeItem('registeredUsers');localStorage.removeItem('currentUser')}
    if(!keepStories){localStorage.removeItem('activeStories');localStorage.removeItem('completedStories')}
    for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(!k)continue;if(k.startsWith('draft_'))localStorage.removeItem(k);if(!keepSettings&&(settingsKeep.has(k)||k==='windowsEasterActive'||k==='preWindowsTheme'))localStorage.removeItem(k)}
    if(!keepSettings)removeWindowsSimulatorUI();
    box.innerHTML=`<section class="delall-modal"><h2><i class="bi bi-check-circle"></i>${t('delAllDone')}</h2><div class="delall-modal-actions"><button class="btn primary" type="button">OK</button></div></section>`;
    box.querySelector('button').onclick=()=>location.href=keepAccounts?'index.html':'login.html';
  };
}
(function initDelAllSecret(){let buf='';document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const target=e.target;if(target&&['INPUT','TEXTAREA','SELECT'].includes(target.tagName))return;const ch=(e.key||'').toLowerCase();if(ch.length!==1)return;buf=(buf+ch).slice(-8);if(buf.endsWith('delall')){buf='';openDelAllModal()}})})();


/* ===== ver52 profiles + anime easter eggs ===== */
Object.assign(I18N.en,{
  byAuthor:'by',
  profileNotFound:'Profile not found.',
  profileBioEmpty:'This author has not added a bio yet.',
  profileStoriesCreated:'Stories created',
  profileParagraphsWritten:'Paragraphs written',
  profileCollaborations:'Collaborations',
  profileFinishedStories:'Finished stories',
  profileCreatedStories:'Created stories',
  profileCreatedStoriesText:'Stories this author started.',
  profileParticipatedStories:'Participated stories',
  profileParticipatedStoriesText:'Stories where this author added paragraphs.',
  profileNoCreatedStories:'No created stories yet.',
  profileNoParticipatedStories:'No collaborative stories yet.',
  profilePage:'Profile',
  animeModeTitle:'Anime secret mode',
  animeModeText:'Open stylish anime-inspired easter eggs with curated artwork and a unified interface.',
  animeOpenAnime:'Open anime mode',
  animeOpenManga:'Open manga mode',
  animeOpenSakura:'Open sakura mode',
  animeBack:'Back to normal site',
  animeNowPlaying:'Secret mode',
  animeQuickStories:'Stories',
  animeQuickCreate:'Create',
  animeQuickProfile:'Profile',
  animeQuickSettings:'Settings',
  animeCardOne:'Writing club',
  animeCardTwo:'Neon city',
  animeCardThree:'Fantasy portal',
  animeCardTextOne:'A warm creative corner for co-writing and calm inspiration.',
  animeCardTextTwo:'A vibrant night mode for bold ideas and collaborative twists.',
  animeCardTextThree:'A magical reading atmosphere where every story opens a new world.'
});
Object.assign(I18N.ru||{},{
  byAuthor:'автор:',
  profileNotFound:'Профиль не найден.',
  profileBioEmpty:'Этот автор пока не добавил описание.',
  profileStoriesCreated:'Создано историй',
  profileParagraphsWritten:'Написано абзацев',
  profileCollaborations:'Совместных историй',
  profileFinishedStories:'Завершённых историй',
  profileCreatedStories:'Созданные истории',
  profileCreatedStoriesText:'Истории, которые начал этот автор.',
  profileParticipatedStories:'Истории с участием',
  profileParticipatedStoriesText:'Истории, в которые этот автор добавлял абзацы.',
  profileNoCreatedStories:'Пока нет созданных историй.',
  profileNoParticipatedStories:'Пока нет совместных историй.',
  profilePage:'Профиль',
  animeModeTitle:'Аниме-секрет',
  animeModeText:'Открывает стилизованные аниме-пасхалки с иллюстрациями и единым интерфейсом.',
  animeOpenAnime:'Открыть anime mode',
  animeOpenManga:'Открыть manga mode',
  animeOpenSakura:'Открыть sakura mode',
  animeBack:'Вернуть обычный сайт',
  animeNowPlaying:'Секретный режим',
  animeQuickStories:'Истории',
  animeQuickCreate:'Создать',
  animeQuickProfile:'Профиль',
  animeQuickSettings:'Настройки',
  animeCardOne:'Клуб писателей',
  animeCardTwo:'Неоновый город',
  animeCardThree:'Фэнтези-портал',
  animeCardTextOne:'Тёплый творческий уголок для совместного письма и вдохновения.',
  animeCardTextTwo:'Яркий ночной режим для смелых идей и неожиданных сюжетов.',
  animeCardTextThree:'Магическая атмосфера чтения, где каждая история открывает новый мир.'
});
Object.assign(I18N.pt||{},{
  byAuthor:'por',
  profileNotFound:'Perfil não encontrado.',
  profileBioEmpty:'Este autor ainda não adicionou uma biografia.',
  profileStoriesCreated:'Histórias criadas',
  profileParagraphsWritten:'Parágrafos escritos',
  profileCollaborations:'Colaborações',
  profileFinishedStories:'Histórias terminadas',
  profileCreatedStories:'Histórias criadas',
  profileCreatedStoriesText:'Histórias iniciadas por este autor.',
  profileParticipatedStories:'Histórias com participação',
  profileParticipatedStoriesText:'Histórias onde este autor adicionou parágrafos.',
  profileNoCreatedStories:'Ainda não há histórias criadas.',
  profileNoParticipatedStories:'Ainda não há histórias colaborativas.',
  profilePage:'Perfil',
  animeModeTitle:'Modo secreto anime',
  animeModeText:'Abre easter eggs inspirados em anime com ilustrações e uma interface unificada.',
  animeOpenAnime:'Abrir anime mode',
  animeOpenManga:'Abrir manga mode',
  animeOpenSakura:'Abrir sakura mode',
  animeBack:'Voltar ao site normal',
  animeNowPlaying:'Modo secreto',
  animeQuickStories:'Histórias',
  animeQuickCreate:'Criar',
  animeQuickProfile:'Perfil',
  animeQuickSettings:'Definições',
  animeCardOne:'Clube de escrita',
  animeCardTwo:'Cidade neon',
  animeCardThree:'Portal fantástico',
  animeCardTextOne:'Um canto criativo acolhedor para escrita colaborativa e inspiração.',
  animeCardTextTwo:'Um modo noturno vibrante para ideias ousadas e reviravoltas.',
  animeCardTextThree:'Uma atmosfera mágica de leitura onde cada história abre um novo mundo.'
});

function profileUrl(id){ return 'profile.html?id='+encodeURIComponent(String(id||currentUser()?.id||'')); }
const __prevNavVer52 = nav;
nav=function(){
  const u=currentUser();const p=pageName();
  const logged=`<a class="nav-link ${p==='index.html'?'active':''}" href="index.html">${icon('house-door')}<span>${t('home')}</span></a><a class="nav-link ${p==='stories.html'?'active':''}" href="stories.html">${icon('book')}<span>${t('stories')}</span></a><a class="nav-link ${p==='create.html'?'active':''}" href="create.html">${icon('pen')}<span>${t('create')}</span></a><a class="nav-link ${p==='settings.html'?'active':''}" href="settings.html">${icon('gear')}<span>${t('settings')}</span></a>`;
  const guest=`<a class="nav-link ${p==='login.html'?'active':''}" href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a><a class="nav-link ${p==='register.html'?'active':''}" href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;
  return `<header class="nav"><div class="container nav-inner"><a class="brand" href="index.html"><div class="brand-mark logo-mark"><img class="site-logo-img" src="assets/img/site-logo-icon.png" alt="Collaborative Stories"></div><div class="brand-name"><strong>${t('appTitle')}</strong><br><span class="muted small">${t('tagline')}</span></div></a><nav class="nav-links">${u?logged:guest}</nav><div class="nav-actions"><div class="lang-select"><button class="icon-btn lang-toggle" id="langBtn" title="${t('language')}"><span id="langFlag">${flagIcon(lang())}</span><span id="langLabel">${LANGS[lang()].label}</span><i class="bi bi-chevron-down"></i></button><div class="lang-menu hidden" id="langMenu">${Object.entries(LANGS).map(([k,v])=>`<button class="lang-option ${k===lang()?'active':''}" data-lang="${k}"><span>${flagIcon(k)}</span><strong>${v.label}</strong><span class="muted small">${v.name||''}</span></button>`).join('')}</div></div><button class="icon-btn" id="themeBtn" title="${t('theme')}">${icon('palette2')}</button>${u?`<a class="profile-chip" href="${profileUrl(u.id)}">${avatar(u)}<span>${esc(u.username||t('profilePage'))}</span></a><button class="btn ghost" id="logoutBtn">${icon('box-arrow-right')}<span>${t('exit')}</span></button>`:`<a class="btn primary" href="register.html">${icon('stars')}<span>${t('start')}</span></a>`}</div></div></header>`
}

const ANIME_EASTER_MODES={
  anime:{title:'Anime mode',subtitle:'Creative writing club · vibrant and detailed',accent:'#ef6ca7',image:'assets/img/anime_studio.png'},
  manga:{title:'Manga mode',subtitle:'Cinematic panels · urban neon storytelling',accent:'#5e7fff',image:'assets/img/anime_neon.png'},
  sakura:{title:'Sakura mode',subtitle:'Soft romance · dreamy floral atmosphere',accent:'#ff87b1',image:'assets/img/anime_sakura.png'}
};
function activeAnimeMode(){ const mode=localStorage.getItem('animeEasterMode')||''; return ANIME_EASTER_MODES[mode]?mode:''; }
function activateAnimeEasterMode(mode){ if(!ANIME_EASTER_MODES[mode]) return; localStorage.setItem('animeEasterMode',mode); mountAnimeEaster(); updateAnimeEasterVisibility(); }
function clearAnimeEasterMode(){ localStorage.removeItem('animeEasterMode'); updateAnimeEasterVisibility(); }
function animeGalleryCards(mode){
  const primary=ANIME_EASTER_MODES[mode]?.image || 'assets/img/anime_studio.png';
  return [
    {img:primary,title:t('animeCardOne'),text:t('animeCardTextOne')},
    {img:'assets/img/anime_neon.png',title:t('animeCardTwo'),text:t('animeCardTextTwo')},
    {img:'assets/img/anime_fantasy.png',title:t('animeCardThree'),text:t('animeCardTextThree')}
  ];
}
function animeLayerHTML(mode){
  const data=ANIME_EASTER_MODES[mode]||ANIME_EASTER_MODES.anime;
  const cards=animeGalleryCards(mode);
  return `<div id="animeEasterLayer" class="anime-easter-layer ${mode}">
    <div class="anime-easter-shell">
      <div class="anime-easter-topbar">
        <div><span class="eyebrow"><i class="bi bi-stars"></i> ${t('animeNowPlaying')}</span><h2>${esc(data.title)}</h2><p>${esc(data.subtitle)}</p></div>
        <div class="anime-easter-actions">
          <button class="btn soft" type="button" data-anime-switch="anime">anime</button>
          <button class="btn soft" type="button" data-anime-switch="manga">manga</button>
          <button class="btn soft" type="button" data-anime-switch="sakura">sakura</button>
          <button class="btn primary" type="button" id="animeCloseBtn"><i class="bi bi-x-circle"></i><span>${t('animeBack')}</span></button>
        </div>
      </div>
      <section class="anime-easter-hero panel" style="--anime-accent:${esc(data.accent)}">
        <div class="anime-easter-hero-copy">
          <span class="eyebrow"><i class="bi bi-magic"></i> ${esc(data.title)}</span>
          <h3>${esc(data.subtitle)}</h3>
          <p>${t('animeModeText')}</p>
          <div class="hero-actions">
            <a class="btn primary" href="stories.html"><i class="bi bi-book"></i><span>${t('animeQuickStories')}</span></a>
            <a class="btn soft" href="create.html"><i class="bi bi-pencil-square"></i><span>${t('animeQuickCreate')}</span></a>
            <a class="btn soft" href="profile.html"><i class="bi bi-person-circle"></i><span>${t('animeQuickProfile')}</span></a>
            <a class="btn soft" href="settings.html"><i class="bi bi-gear"></i><span>${t('animeQuickSettings')}</span></a>
          </div>
        </div>
        <div class="anime-easter-hero-art"><img src="${esc(data.image)}" alt="${esc(data.title)}"></div>
      </section>
      <section class="anime-gallery-grid">
        ${cards.map(card=>`<article class="anime-gallery-card panel"><img src="${esc(card.img)}" alt="${esc(card.title)}"><div><h3>${esc(card.title)}</h3><p>${esc(card.text)}</p></div></article>`).join('')}
      </section>
    </div>
  </div>`;
}
function mountAnimeEaster(){
  let old=qs('#animeEasterLayer');
  if(old) old.remove();
  const mode=activeAnimeMode();
  if(!mode) return;
  document.body.insertAdjacentHTML('afterbegin',animeLayerHTML(mode));
  qs('#animeCloseBtn')?.addEventListener('click',clearAnimeEasterMode);
  qsa('[data-anime-switch]').forEach(btn=>btn.addEventListener('click',()=>activateAnimeEasterMode(btn.dataset.animeSwitch)));
}
function updateAnimeEasterVisibility(){
  const mode=activeAnimeMode();
  document.documentElement.classList.toggle('anime-easter-active',!!mode);
  let layer=qs('#animeEasterLayer');
  if(!mode){ if(layer) layer.remove(); return; }
  if(!layer) mountAnimeEaster();
}
(function(){
  let buffer='';
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey) return;
    if((e.target&&/input|textarea/i.test(e.target.tagName)) || e.target?.isContentEditable) return;
    if((e.key||'').length===1) buffer=(buffer + e.key.toLowerCase()).slice(-24);
    const map={anime:['anime','фтшьу'],manga:['manga','ьфтпф'],sakura:['sakura','ыфлгкф']};
    Object.entries(map).forEach(([mode,keys])=>{ if(keys.some(k=>buffer.endsWith(k))) activateAnimeEasterMode(mode); });
    if(e.key==='Escape' && activeAnimeMode()) clearAnimeEasterMode();
  });
})();
const __prevMountChromeVer52 = mountChrome;
mountChrome=function(){ __prevMountChromeVer52(); mountAnimeEaster(); updateAnimeEasterVisibility(); }


/* ===== ver53: remove anime easter eggs, add Matrix, friends and DM helpers ===== */
Object.assign(I18N.en,{
  friends:'Friends',addFriend:'Add friend',removeFriend:'Remove friend',sendMessage:'Message',messages:'Messages',myChats:'My chats',chooseChat:'Choose a chat',online:'online',typeMessage:'Write a message...',attachMedia:'Attach media',emoji:'Emoji',friendAdded:'Added to friends.',friendRemoved:'Removed from friends.',noChatsYet:'No chats yet. Open a user profile and start a conversation.',noMessagesYet:'No messages yet. Say hello!',media:'Media',openProfile:'Open profile',matrixModeTitle:'Matrix mode enabled',matrixModeText:'The site switched into a Matrix-style terminal easter egg.',matrixBack:'Exit Matrix',matrixHeroTitle:'Wake up, writer...',matrixHeroText:'The story has you. Follow the green letters, open your profile, or return to the library.',matrixStories:'Stories database',matrixProfile:'Operator profile',matrixCreate:'Write new signal',matrixSettings:'System settings',matrixHint:'Type matrix again or press Esc to leave.'
});
Object.assign(I18N.ru||{}, {
  friends:'Друзья',addFriend:'Добавить в друзья',removeFriend:'Удалить из друзей',sendMessage:'Личная переписка',messages:'Сообщения',myChats:'Мои чаты',chooseChat:'Выберите чат',online:'в сети',typeMessage:'Напишите сообщение...',attachMedia:'Прикрепить медиа',emoji:'Смайлики',friendAdded:'Пользователь добавлен в друзья.',friendRemoved:'Пользователь удалён из друзей.',noChatsYet:'Пока нет чатов. Открой профиль пользователя и начни переписку.',noMessagesYet:'Сообщений пока нет. Поздоровайтесь!',media:'Медиа',openProfile:'Открыть профиль',matrixModeTitle:'Включён режим Matrix',matrixModeText:'Сайт переключился в терминальную Matrix-пасхалку.',matrixBack:'Выйти из Matrix',matrixHeroTitle:'Проснись, автор...',matrixHeroText:'История зовёт тебя. Следуй за зелёными символами, открой профиль или вернись в библиотеку.',matrixStories:'База историй',matrixProfile:'Профиль оператора',matrixCreate:'Новый сигнал',matrixSettings:'Настройки системы',matrixHint:'Напиши matrix ещё раз или нажми Esc, чтобы выйти.'
});
Object.assign(I18N.pt||{}, {
  friends:'Amigos',addFriend:'Adicionar amigo',removeFriend:'Remover amigo',sendMessage:'Mensagem privada',messages:'Mensagens',myChats:'Os meus chats',chooseChat:'Escolhe um chat',online:'online',typeMessage:'Escreve uma mensagem...',attachMedia:'Anexar media',emoji:'Emoji',friendAdded:'Utilizador adicionado aos amigos.',friendRemoved:'Utilizador removido dos amigos.',noChatsYet:'Ainda não há chats. Abre o perfil de alguém e começa uma conversa.',noMessagesYet:'Ainda não há mensagens. Diz olá!',media:'Media',openProfile:'Abrir perfil',matrixModeTitle:'Modo Matrix ativado',matrixModeText:'O site mudou para uma surpresa em estilo terminal Matrix.',matrixBack:'Sair da Matrix',matrixHeroTitle:'Acorda, escritor...',matrixHeroText:'A história chama por ti. Segue as letras verdes, abre o perfil ou volta à biblioteca.',matrixStories:'Base de histórias',matrixProfile:'Perfil do operador',matrixCreate:'Novo sinal',matrixSettings:'Definições do sistema',matrixHint:'Escreve matrix outra vez ou prime Esc para sair.'
});

/* Old anime modes are disabled completely. */
function activeAnimeMode(){return ''}
function activateAnimeEasterMode(){localStorage.removeItem('animeEasterMode');qs('#animeEasterLayer')?.remove();document.documentElement.classList.remove('anime-easter-active')}
function clearAnimeEasterMode(){localStorage.removeItem('animeEasterMode');qs('#animeEasterLayer')?.remove();document.documentElement.classList.remove('anime-easter-active')}
function mountAnimeEaster(){qs('#animeEasterLayer')?.remove();document.documentElement.classList.remove('anime-easter-active')}

function getUserById(id){return users().find(u=>String(u.id)===String(id))||null}
function saveUserRecord(updated){
  const list=users();
  const idx=list.findIndex(u=>String(u.id)===String(updated.id));
  if(idx>=0) list[idx]=updated; else list.push(updated);
  setUsers(list);
  if(String(currentUser()?.id)===String(updated.id)) setCurrentUser(updated);
}
function areFriends(a,b){
  const user=getUserById(a); if(!user) return false;
  return (user.friends||[]).some(id=>String(id)===String(b));
}
function setFriendship(a,b,enabled){
  const list=users();
  const ia=list.findIndex(u=>String(u.id)===String(a));
  const ib=list.findIndex(u=>String(u.id)===String(b));
  if(ia<0||ib<0) return false;
  const add=(u,id)=>({...u,friends:[...new Set([...(u.friends||[]).map(String),String(id)])]});
  const del=(u,id)=>({...u,friends:(u.friends||[]).map(String).filter(x=>x!==String(id))});
  list[ia]=enabled?add(list[ia],b):del(list[ia],b);
  list[ib]=enabled?add(list[ib],a):del(list[ib],a);
  setUsers(list);
  if(String(currentUser()?.id)===String(a)) setCurrentUser(list[ia]);
  if(String(currentUser()?.id)===String(b)) setCurrentUser(list[ib]);
  return true;
}
function dmPair(a,b){return [String(a),String(b)].sort().join('__')}
function directMessages(){return read('directMessages',[])}
function setDirectMessages(v){write('directMessages',v)}
function messagesForPair(a,b){const p=dmPair(a,b);return directMessages().filter(m=>m.pair===p).sort((x,y)=>(x.createdAt||0)-(y.createdAt||0))}
function saveDirectMessage(msg){const list=directMessages();list.push(msg);setDirectMessages(list);return msg}

function isMatrixActive(){return localStorage.getItem('matrixEasterActive')==='yes'}
function matrixLayerHTML(){return `<div id="matrixEasterLayer" class="matrix-easter-layer"><canvas id="matrixRainCanvas"></canvas><section class="matrix-panel"><div class="matrix-terminal-head"><span></span><span></span><span></span><strong>${t('matrixModeTitle')}</strong></div><div class="matrix-terminal-body"><p class="matrix-code">$ access granted / collaborative_stories</p><h1>${t('matrixHeroTitle')}</h1><p>${t('matrixHeroText')}</p><div class="matrix-actions"><a class="btn primary" href="stories.html"><i class="bi bi-database"></i><span>${t('matrixStories')}</span></a><a class="btn soft" href="profile.html"><i class="bi bi-person-badge"></i><span>${t('matrixProfile')}</span></a><a class="btn soft" href="create.html"><i class="bi bi-terminal-plus"></i><span>${t('matrixCreate')}</span></a><a class="btn soft" href="settings.html"><i class="bi bi-gear"></i><span>${t('matrixSettings')}</span></a><button id="matrixCloseBtn" class="btn danger" type="button"><i class="bi bi-x-circle"></i><span>${t('matrixBack')}</span></button></div><p class="matrix-hint">${t('matrixHint')}</p></div></section></div>`}
function activateMatrix(){localStorage.setItem('matrixEasterActive','yes');mountMatrix();}
function deactivateMatrix(){localStorage.removeItem('matrixEasterActive');document.documentElement.classList.remove('matrix-active');qs('#matrixEasterLayer')?.remove();if(window.__matrixRainTimer){cancelAnimationFrame(window.__matrixRainTimer);window.__matrixRainTimer=null}}
function mountMatrix(){
  if(!isMatrixActive()){deactivateMatrix();return}
  document.documentElement.classList.add('matrix-active');
  if(!qs('#matrixEasterLayer')) document.body.insertAdjacentHTML('afterbegin',matrixLayerHTML());
  qs('#matrixCloseBtn')?.addEventListener('click',deactivateMatrix);
  startMatrixRain();
}
function startMatrixRain(){
  const canvas=qs('#matrixRainCanvas'); if(!canvas) return;
  const ctx=canvas.getContext('2d');
  const chars='01アイウエオカキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let cols=[],font=16;
  function resize(){canvas.width=innerWidth;canvas.height=innerHeight;font=Math.max(14,Math.floor(innerWidth/95));cols=Array(Math.ceil(canvas.width/font)).fill(0).map(()=>Math.random()*canvas.height/font)}
  resize();
  window.addEventListener('resize',resize,{passive:true});
  function draw(){
    ctx.fillStyle='rgba(0,0,0,.08)';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#38ff8a';ctx.font=font+'px monospace';
    for(let i=0;i<cols.length;i++){const txt=chars[Math.floor(Math.random()*chars.length)];ctx.fillText(txt,i*font,cols[i]*font);if(cols[i]*font>canvas.height&&Math.random()>.975)cols[i]=0;cols[i]+=1;}
    window.__matrixRainTimer=requestAnimationFrame(draw);
  }
  draw();
}
(function(){
  let matrixBuffer='';
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey) return;
    if((e.target&&/input|textarea/i.test(e.target.tagName))||e.target?.isContentEditable) return;
    if(e.key==='Escape'&&isMatrixActive()){deactivateMatrix();return}
    if((e.key||'').length===1){matrixBuffer=(matrixBuffer+e.key.toLowerCase()).slice(-20);}
    if(matrixBuffer.endsWith('matrix')||matrixBuffer.endsWith('ьфекшч')){isMatrixActive()?deactivateMatrix():activateMatrix();matrixBuffer='';}
  });
})();

const __prevMountChromeVer53=mountChrome;
mountChrome=function(){
  __prevMountChromeVer53();
  const themeBtn=qs('#themeBtn');
  if(themeBtn){themeBtn.innerHTML=icon('palette2');themeBtn.title=t('theme')}
  clearAnimeEasterMode();
  if(isMatrixActive()) mountMatrix();
}


/* ===== ver54 fully functional Matrix mode ===== */
Object.assign(I18N.en||{}, {
  matrixCommandPlaceholder:'type help, stories, users, chat, create...',
  matrixDashboard:'Dashboard', matrixUsers:'Users', matrixFriends:'Friends', matrixMessages:'Messages', matrixOpen:'Open', matrixChat:'Chat', matrixCommandHelp:'Commands: help, stories, users, friends, chats, profile [name], chat <name>, add <name>, remove <name>, msg <name> <text>, create Title | Genre | Description, open <story>, clear, exit.',
  matrixNoUser:'User not found.', matrixNoStory:'Story not found.', matrixCreated:'Story created.', matrixSent:'Message sent.', matrixCleared:'Terminal cleared.', matrixNeedLogin:'Log in to use this Matrix command.', matrixEnterCommand:'Enter a command below.', matrixCreateInline:'Create from Matrix', matrixTitle:'Title', matrixGenre:'Genre', matrixDescription:'Description', matrixSend:'Send signal', matrixQuickActions:'Quick actions', matrixSystemOnline:'system online', matrixStoriesCount:'stories', matrixUsersCount:'users', matrixChatsCount:'chats', matrixFriendsCount:'friends', matrixLastSignal:'Last signal', matrixNoSignals:'No signals yet.', matrixTypeMessage:'Type a private message...', matrixYou:'You'
});
Object.assign(I18N.ru||{}, {
  matrixCommandPlaceholder:'напиши help, stories, users, chat, create...',
  matrixDashboard:'Панель', matrixUsers:'Пользователи', matrixFriends:'Друзья', matrixMessages:'Сообщения', matrixOpen:'Открыть', matrixChat:'Чат', matrixCommandHelp:'Команды: help, stories, users, friends, chats, profile [имя], chat <имя>, add <имя>, remove <имя>, msg <имя> <текст>, create Название | Жанр | Описание, open <история>, clear, exit.',
  matrixNoUser:'Пользователь не найден.', matrixNoStory:'История не найдена.', matrixCreated:'История создана.', matrixSent:'Сообщение отправлено.', matrixCleared:'Терминал очищен.', matrixNeedLogin:'Войдите в аккаунт, чтобы использовать эту команду Matrix.', matrixEnterCommand:'Введите команду ниже.', matrixCreateInline:'Создать из Matrix', matrixTitle:'Название', matrixGenre:'Жанр', matrixDescription:'Описание', matrixSend:'Отправить сигнал', matrixQuickActions:'Быстрые действия', matrixSystemOnline:'система активна', matrixStoriesCount:'историй', matrixUsersCount:'пользователей', matrixChatsCount:'чатов', matrixFriendsCount:'друзей', matrixLastSignal:'Последний сигнал', matrixNoSignals:'Сигналов пока нет.', matrixTypeMessage:'Напишите личное сообщение...', matrixYou:'Вы'
});
Object.assign(I18N.pt||{}, {
  matrixCommandPlaceholder:'escreve help, stories, users, chat, create...',
  matrixDashboard:'Painel', matrixUsers:'Utilizadores', matrixFriends:'Amigos', matrixMessages:'Mensagens', matrixOpen:'Abrir', matrixChat:'Chat', matrixCommandHelp:'Comandos: help, stories, users, friends, chats, profile [nome], chat <nome>, add <nome>, remove <nome>, msg <nome> <texto>, create Título | Género | Descrição, open <história>, clear, exit.',
  matrixNoUser:'Utilizador não encontrado.', matrixNoStory:'História não encontrada.', matrixCreated:'História criada.', matrixSent:'Mensagem enviada.', matrixCleared:'Terminal limpo.', matrixNeedLogin:'Entra na conta para usar este comando Matrix.', matrixEnterCommand:'Escreve um comando abaixo.', matrixCreateInline:'Criar pela Matrix', matrixTitle:'Título', matrixGenre:'Género', matrixDescription:'Descrição', matrixSend:'Enviar sinal', matrixQuickActions:'Ações rápidas', matrixSystemOnline:'sistema online', matrixStoriesCount:'histórias', matrixUsersCount:'utilizadores', matrixChatsCount:'chats', matrixFriendsCount:'amigos', matrixLastSignal:'Último sinal', matrixNoSignals:'Ainda não há sinais.', matrixTypeMessage:'Escreve uma mensagem privada...', matrixYou:'Tu'
});

window.__matrixState = window.__matrixState || {log:[], screen:'dashboard', selectedUserId:''};
function matrixUser(){ return currentUser && currentUser(); }
function matrixLogLine(text,type='info'){
  window.__matrixState.log.push({text:String(text),type,at:Date.now()});
  window.__matrixState.log=window.__matrixState.log.slice(-80);
  renderMatrixLog();
}
function renderMatrixLog(){
  const root=qs('#matrixLog'); if(!root) return;
  const rows=window.__matrixState.log.length?window.__matrixState.log:[{text:t('matrixEnterCommand'),type:'muted',at:Date.now()}];
  root.innerHTML=rows.map(row=>`<div class="matrix-log-line ${row.type}"><span>${new Date(row.at).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</span><code>${esc(row.text)}</code></div>`).join('');
  root.scrollTop=root.scrollHeight;
}
function matrixLayerHTML(){
  return `<div id="matrixEasterLayer" class="matrix-easter-layer matrix-functional">
    <canvas id="matrixRainCanvas"></canvas>
    <div class="matrix-shell">
      <aside class="matrix-sidebar">
        <div class="matrix-brand"><i class="bi bi-terminal"></i><div><strong>COLLAB_MATRIX</strong><small>${t('matrixSystemOnline')}</small></div></div>
        <nav class="matrix-nav">
          <button type="button" data-matrix-view="dashboard"><i class="bi bi-grid"></i><span>${t('matrixDashboard')}</span></button>
          <button type="button" data-matrix-view="stories"><i class="bi bi-database"></i><span>${t('matrixStories')}</span></button>
          <button type="button" data-matrix-view="users"><i class="bi bi-people"></i><span>${t('matrixUsers')}</span></button>
          <button type="button" data-matrix-view="friends"><i class="bi bi-person-check"></i><span>${t('matrixFriends')}</span></button>
          <button type="button" data-matrix-view="messages"><i class="bi bi-chat-dots"></i><span>${t('matrixMessages')}</span></button>
          <button type="button" data-matrix-view="profile"><i class="bi bi-person-badge"></i><span>${t('matrixProfile')}</span></button>
          <button type="button" data-matrix-view="create"><i class="bi bi-terminal-plus"></i><span>${t('matrixCreate')}</span></button>
        </nav>
        <button id="matrixCloseBtn" class="matrix-exit" type="button"><i class="bi bi-x-circle"></i><span>${t('matrixBack')}</span></button>
      </aside>
      <main class="matrix-main">
        <header class="matrix-topline"><div><p class="matrix-code">$ access granted / collaborative_stories</p><h1>${t('matrixHeroTitle')}</h1></div><span class="matrix-clock" id="matrixClock"></span></header>
        <section id="matrixScreen" class="matrix-screen"></section>
        <section class="matrix-console">
          <div id="matrixLog" class="matrix-log"></div>
          <form id="matrixCommandForm" class="matrix-command-form"><span>&gt;</span><input id="matrixCommandInput" autocomplete="off" spellcheck="false" placeholder="${esc(t('matrixCommandPlaceholder'))}"><button type="submit"><i class="bi bi-send"></i></button></form>
        </section>
      </main>
    </div>
  </div>`;
}
function activateMatrix(){
  localStorage.setItem('matrixEasterActive','yes');
  mountMatrix();
  matrixLogLine(t('matrixModeText'),'success');
}
function deactivateMatrix(){
  localStorage.removeItem('matrixEasterActive');
  document.documentElement.classList.remove('matrix-active');
  qs('#matrixEasterLayer')?.remove();
  if(window.__matrixRainTimer){cancelAnimationFrame(window.__matrixRainTimer);window.__matrixRainTimer=null;}
  if(window.__matrixClockTimer){clearInterval(window.__matrixClockTimer);window.__matrixClockTimer=null;}
}
function mountMatrix(){
  if(!isMatrixActive()){deactivateMatrix();return;}
  document.documentElement.classList.add('matrix-active');
  if(!qs('#matrixEasterLayer')) document.body.insertAdjacentHTML('afterbegin',matrixLayerHTML());
  bindMatrixUI();
  startMatrixRain();
  updateMatrixClock();
  if(!window.__matrixClockTimer) window.__matrixClockTimer=setInterval(updateMatrixClock,1000);
  renderMatrixScreen(window.__matrixState.screen||'dashboard');
  renderMatrixLog();
  setTimeout(()=>qs('#matrixCommandInput')?.focus(),80);
}
function bindMatrixUI(){
  qs('#matrixCloseBtn')?.addEventListener('click',deactivateMatrix);
  qsa('[data-matrix-view]').forEach(btn=>btn.onclick=()=>renderMatrixScreen(btn.dataset.matrixView));
  qs('#matrixCommandForm')?.addEventListener('submit',e=>{e.preventDefault();const input=qs('#matrixCommandInput');const cmd=(input?.value||'').trim();if(!cmd)return;matrixLogLine('> '+cmd,'cmd');input.value='';runMatrixCommand(cmd);});
  qs('#matrixScreen')?.addEventListener('click',e=>{
    const view=e.target.closest('[data-matrix-open-view]'); if(view){renderMatrixScreen(view.dataset.matrixOpenView);return;}
    const link=e.target.closest('[data-matrix-link]'); if(link){location.href=link.dataset.matrixLink;return;}
    const add=e.target.closest('[data-matrix-add-friend]'); if(add){matrixToggleFriend(add.dataset.matrixAddFriend);return;}
    const chat=e.target.closest('[data-matrix-chat-user]'); if(chat){renderMatrixChat(chat.dataset.matrixChatUser);return;}
  });
  qs('#matrixScreen')?.addEventListener('submit',e=>{
    const create=e.target.closest('#matrixCreateForm');
    if(create){e.preventDefault();matrixCreateFromForm(create);return;}
    const chat=e.target.closest('#matrixInlineChatForm');
    if(chat){e.preventDefault();matrixSendInlineChat(chat);return;}
  });
}
function updateMatrixClock(){const c=qs('#matrixClock');if(c)c.textContent=new Date().toLocaleString();}
function startMatrixRain(){
  const canvas=qs('#matrixRainCanvas'); if(!canvas) return;
  const ctx=canvas.getContext('2d');
  if(window.__matrixRainTimer){cancelAnimationFrame(window.__matrixRainTimer);window.__matrixRainTimer=null;}
  const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789アイウエオカキクケコサシスセソタチツテトナニヌネノ░▒▓█<>/{}[]$#@&';
  let w=0,h=0,cols=[],font=16;
  function resize(){w=canvas.width=window.innerWidth;h=canvas.height=window.innerHeight;font=Math.max(13,Math.floor(w/95));cols=Array(Math.ceil(w/font)).fill(0).map(()=>Math.random()*h/font);}
  resize(); window.addEventListener('resize',resize,{passive:true});
  function draw(){ctx.fillStyle='rgba(0,0,0,.075)';ctx.fillRect(0,0,w,h);ctx.fillStyle='#23ff72';ctx.font=font+'px monospace';cols.forEach((y,i)=>{const ch=chars[Math.floor(Math.random()*chars.length)];ctx.fillText(ch,i*font,y*font);if(y*font>h&&Math.random()>.975)cols[i]=0;cols[i]=y+1;});window.__matrixRainTimer=requestAnimationFrame(draw)}
  draw();
}
function matrixStats(){
  const u=matrixUser();
  const stories=allStories();
  const chats=u?directMessages().filter(m=>String(m.from)===String(u.id)||String(m.to)===String(u.id)).map(m=>m.pair):[];
  return {stories:stories.length, users:users().length, chats:new Set(chats).size, friends:u?(u.friends||[]).length:0};
}
function renderMatrixScreen(view='dashboard',payload={}){
  window.__matrixState.screen=view;
  qsa('[data-matrix-view]').forEach(btn=>btn.classList.toggle('active',btn.dataset.matrixView===view));
  const root=qs('#matrixScreen'); if(!root) return;
  const u=matrixUser();
  if(!u && !['dashboard'].includes(view)){root.innerHTML=matrixNeedLoginHTML();return;}
  if(view==='stories') root.innerHTML=matrixStoriesHTML();
  else if(view==='users') root.innerHTML=matrixUsersHTML();
  else if(view==='friends') root.innerHTML=matrixFriendsHTML();
  else if(view==='messages') root.innerHTML=matrixMessagesHTML();
  else if(view==='profile') root.innerHTML=matrixProfileHTML(payload.userId||u?.id);
  else if(view==='create') root.innerHTML=matrixCreateHTML();
  else root.innerHTML=matrixDashboardHTML();
}
function matrixNeedLoginHTML(){return `<div class="matrix-card"><h2>${t('matrixNeedLogin')}</h2><div class="matrix-actions"><button class="btn primary" data-matrix-link="login.html"><i class="bi bi-box-arrow-in-right"></i>${t('login')}</button><button class="btn soft" data-matrix-link="register.html"><i class="bi bi-person-plus"></i>${t('register')}</button></div></div>`}
function matrixDashboardHTML(){
  const s=matrixStats();
  return `<div class="matrix-dashboard"><div class="matrix-stat"><strong>${s.stories}</strong><span>${t('matrixStoriesCount')}</span></div><div class="matrix-stat"><strong>${s.users}</strong><span>${t('matrixUsersCount')}</span></div><div class="matrix-stat"><strong>${s.chats}</strong><span>${t('matrixChatsCount')}</span></div><div class="matrix-stat"><strong>${s.friends}</strong><span>${t('matrixFriendsCount')}</span></div></div><div class="matrix-card"><h2>${t('matrixQuickActions')}</h2><p>${t('matrixCommandHelp')}</p><div class="matrix-actions"><button class="btn soft" data-matrix-open-view="stories"><i class="bi bi-database"></i>${t('matrixStories')}</button><button class="btn soft" data-matrix-open-view="users"><i class="bi bi-people"></i>${t('matrixUsers')}</button><button class="btn soft" data-matrix-open-view="messages"><i class="bi bi-chat-dots"></i>${t('matrixMessages')}</button><button class="btn soft" data-matrix-open-view="create"><i class="bi bi-terminal-plus"></i>${t('matrixCreate')}</button></div></div><div class="matrix-list">${allStories().slice(0,4).map(matrixStoryItemHTML).join('')||`<div class="matrix-empty">${t('noStories')}</div>`}</div>`;
}
function matrixStoriesHTML(){return `<div class="matrix-card"><h2>${t('matrixStories')}</h2><p>${t('matrixHeroText')}</p></div><div class="matrix-list">${allStories().map(matrixStoryItemHTML).join('')||`<div class="matrix-empty">${t('noStories')}</div>`}</div>`;}
function matrixStoryItemHTML(s){return `<article class="matrix-item"><div><strong>${esc(s.title)}</strong><small>${esc(s.genre||t('story'))} · ${t('byAuthor')} ${esc(userName(s.creatorId))} · ${(s.paragraphs||[]).length} ${t('paragraphs')}</small></div><div class="matrix-actions mini"><button class="btn primary" data-matrix-link="story.html?id=${encodeURIComponent(String(s.id))}">${t('matrixOpen')}</button><button class="btn soft" data-matrix-link="profile.html?id=${encodeURIComponent(String(s.creatorId||''))}">${t('profilePage')||t('profile')}</button></div></article>`}
function matrixUsersHTML(){const me=matrixUser();return `<div class="matrix-card"><h2>${t('matrixUsers')}</h2></div><div class="matrix-list">${users().map(u=>matrixUserItemHTML(u,me)).join('')||`<div class="matrix-empty">${t('nothingFound')}</div>`}</div>`;}
function matrixUserItemHTML(u,me=matrixUser()){const self=me&&String(u.id)===String(me.id);const isFriend=me&&areFriends(me.id,u.id);return `<article class="matrix-item user"><div class="row">${avatar(u)}<div><strong>${esc(u.username||'Writer')}</strong><small>${esc(u.bio||u.email||'')}</small></div></div><div class="matrix-actions mini"><button class="btn soft" data-matrix-link="profile.html?id=${encodeURIComponent(String(u.id))}">${t('openProfile')}</button>${!self?`<button class="btn ${isFriend?'danger':'primary'}" data-matrix-add-friend="${esc(String(u.id))}">${isFriend?t('removeFriend'):t('addFriend')}</button><button class="btn soft" data-matrix-chat-user="${esc(String(u.id))}">${t('matrixChat')}</button>`:''}</div></article>`;}
function matrixFriendsHTML(){const me=matrixUser();const list=(me?.friends||[]).map(getUserById).filter(Boolean);return `<div class="matrix-card"><h2>${t('matrixFriends')}</h2></div><div class="matrix-list">${list.map(u=>matrixUserItemHTML(u,me)).join('')||`<div class="matrix-empty">${t('noChatsYet')}</div>`}</div>`;}
function matrixMessagesHTML(){const me=matrixUser();const others=users().filter(u=>String(u.id)!==String(me?.id));return `<div class="matrix-card"><h2>${t('matrixMessages')}</h2></div><div class="matrix-list">${others.map(u=>{const msgs=messagesForPair(me.id,u.id);const last=msgs[msgs.length-1];return `<article class="matrix-item user"><div class="row">${avatar(u)}<div><strong>${esc(u.username||'Writer')}</strong><small>${last?esc(last.text||t('media')):t('matrixNoSignals')}</small></div></div><div class="matrix-actions mini"><button class="btn primary" data-matrix-chat-user="${esc(String(u.id))}">${t('matrixChat')}</button><button class="btn soft" data-matrix-link="messenger.html?user=${encodeURIComponent(String(u.id))}">${t('messages')}</button></div></article>`}).join('')||`<div class="matrix-empty">${t('noChatsYet')}</div>`}</div>`;}
function matrixProfileHTML(id){const u=getUserById(id)||matrixUser();if(!u)return matrixNeedLoginHTML();const created=allStories().filter(s=>String(s.creatorId)===String(u.id)).length;const paras=allStories().reduce((sum,s)=>sum+(s.paragraphs||[]).filter(p=>String(p.authorId)===String(u.id)).length,0);return `<div class="matrix-profile-card"><div class="row">${avatar(u,'avatar xl')}<div><h2>${esc(u.username||'Writer')}</h2><p>${esc(u.bio||t('profileBioEmpty')||'')}</p><div class="chips">${(u.preferences||[]).map(g=>`<span class="chip">${esc(g)}</span>`).join('')}</div></div></div><div class="matrix-dashboard mini"><div class="matrix-stat"><strong>${created}</strong><span>${t('profileStoriesCreated')}</span></div><div class="matrix-stat"><strong>${paras}</strong><span>${t('profileParagraphsWritten')}</span></div></div><div class="matrix-actions"><button class="btn primary" data-matrix-link="profile.html?id=${encodeURIComponent(String(u.id))}">${t('openProfile')}</button>${String(u.id)!==String(matrixUser()?.id)?`<button class="btn soft" data-matrix-chat-user="${esc(String(u.id))}">${t('sendMessage')}</button>`:''}</div></div>`;}
function matrixCreateHTML(){return `<form id="matrixCreateForm" class="matrix-card matrix-form"><h2>${t('matrixCreateInline')}</h2><label>${t('matrixTitle')}<input class="input" name="title" required></label><label>${t('matrixGenre')}<select class="select" name="genre">${GENRES.map(g=>`<option>${esc(g)}</option>`).join('')}</select></label><label>${t('matrixDescription')}<textarea class="textarea" name="description"></textarea></label><button class="btn primary" type="submit"><i class="bi bi-terminal-plus"></i>${t('createAndOpen')}</button></form>`;}
function renderMatrixChat(userId){const u=getUserById(userId);const me=matrixUser();if(!u||!me){matrixLogLine(t('matrixNoUser'),'error');return;}window.__matrixState.screen='messages';window.__matrixState.selectedUserId=String(userId);const msgs=messagesForPair(me.id,u.id);qs('#matrixScreen').innerHTML=`<div class="matrix-chat-panel"><header class="matrix-chat-head"><div class="row">${avatar(u)}<div><strong>${esc(u.username||'Writer')}</strong><small>${t('online')}</small></div></div><button class="btn soft" data-matrix-link="profile.html?id=${encodeURIComponent(String(u.id))}">${t('openProfile')}</button></header><div class="matrix-chat-list">${msgs.map(m=>`<div class="matrix-chat-msg ${String(m.from)===String(me.id)?'mine':''}"><strong>${String(m.from)===String(me.id)?t('matrixYou'):esc(userName(m.from))}</strong><p>${esc(m.text||t('media'))}</p><small>${new Date(m.createdAt||Date.now()).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')||`<div class="matrix-empty">${t('noMessagesYet')}</div>`}</div><form id="matrixInlineChatForm" class="matrix-chat-form" data-chat-user="${esc(String(u.id))}"><input class="input" name="message" autocomplete="off" placeholder="${esc(t('matrixTypeMessage'))}"><button class="btn primary" type="submit"><i class="bi bi-send"></i>${t('send')}</button></form></div>`;setTimeout(()=>qs('#matrixInlineChatForm input')?.focus(),50);}
function matrixSendInlineChat(form){const me=matrixUser();const id=form.dataset.chatUser;const input=form.querySelector('input[name="message"]');const text=(input?.value||'').trim();if(!me||!id||!text)return;saveDirectMessage({id:uid(),pair:dmPair(me.id,id),from:String(me.id),to:String(id),text,media:[],createdAt:Date.now()});input.value='';matrixLogLine(t('matrixSent'),'success');renderMatrixChat(id);}
function matrixCreateFromForm(form){const me=matrixUser();if(!me){matrixLogLine(t('matrixNeedLogin'),'error');return;}const fd=new FormData(form);const title=(fd.get('title')||'').toString().trim();if(!title)return;const story={id:uid(),title,genre:(fd.get('genre')||'Drama').toString(),description:(fd.get('description')||'').toString().trim(),cover:'',creatorId:String(me.id),createdAt:Date.now(),participants:[String(me.id)],paragraphs:[],chat:[]};setActiveStories([story,...activeStories()]);matrixLogLine(`${t('matrixCreated')}: ${title}`,'success');renderMatrixScreen('stories');}
function matrixToggleFriend(id){const me=matrixUser();if(!me)return;toggleFriend(me.id,id);const u=getUserById(id);matrixLogLine(areFriends(me.id,id)?`${t('friendAdded')} ${u?.username||id}`:`${t('friendRemoved')} ${u?.username||id}`,'success');renderMatrixScreen(window.__matrixState.screen||'users');}
function matrixFindUser(token){if(!token)return null;const q=token.toLowerCase();return users().find(u=>String(u.id)===token||String(u.username||'').toLowerCase()===q)||users().find(u=>String(u.username||'').toLowerCase().includes(q));}
function matrixFindStory(token){if(!token)return null;const q=token.toLowerCase();return allStories().find(s=>String(s.id)===token||String(s.title||'').toLowerCase()===q)||allStories().find(s=>String(s.title||'').toLowerCase().includes(q));}
function runMatrixCommand(raw){
  const cmd=raw.trim(); const [head,...rest]=cmd.split(/\s+/); const h=(head||'').toLowerCase(); const arg=rest.join(' ');
  if(['help','?','commands'].includes(h)){matrixLogLine(t('matrixCommandHelp'),'success');renderMatrixScreen('dashboard');return;}
  if(['clear','cls'].includes(h)){window.__matrixState.log=[];renderMatrixLog();matrixLogLine(t('matrixCleared'),'success');return;}
  if(['exit','quit','normal','leave','выход'].includes(h)){deactivateMatrix();return;}
  if(['stories','story','list','истории'].includes(h)){renderMatrixScreen('stories');matrixLogLine(t('matrixStories'),'success');return;}
  if(['users','user','люди','пользователи'].includes(h)){renderMatrixScreen('users');matrixLogLine(t('matrixUsers'),'success');return;}
  if(['friends','друзья'].includes(h)){renderMatrixScreen('friends');matrixLogLine(t('matrixFriends'),'success');return;}
  if(['chats','messages','msglist','сообщения'].includes(h)){renderMatrixScreen('messages');matrixLogLine(t('matrixMessages'),'success');return;}
  if(['profile','me','профиль'].includes(h)){const u=arg?matrixFindUser(arg):matrixUser(); if(!u){matrixLogLine(t('matrixNoUser'),'error');return;} qs('#matrixScreen').innerHTML=matrixProfileHTML(u.id);matrixLogLine(`${t('profilePage')||t('profile')}: ${u.username}`,'success');return;}
  if(['chat','dm'].includes(h)){const u=matrixFindUser(arg); if(!u){matrixLogLine(t('matrixNoUser'),'error');return;} renderMatrixChat(u.id);matrixLogLine(`${t('matrixChat')}: ${u.username}`,'success');return;}
  if(['add','friend'].includes(h)){const u=matrixFindUser(arg); if(!u){matrixLogLine(t('matrixNoUser'),'error');return;} matrixToggleFriend(u.id);return;}
  if(['remove','unfriend'].includes(h)){const u=matrixFindUser(arg); if(!u){matrixLogLine(t('matrixNoUser'),'error');return;} matrixToggleFriend(u.id);return;}
  if(['msg','send'].includes(h)){const [who,...words]=rest;const u=matrixFindUser(who);const text=words.join(' '); if(!u){matrixLogLine(t('matrixNoUser'),'error');return;} if(!text){renderMatrixChat(u.id);return;} const me=matrixUser(); if(!me){matrixLogLine(t('matrixNeedLogin'),'error');return;} saveDirectMessage({id:uid(),pair:dmPair(me.id,u.id),from:String(me.id),to:String(u.id),text,media:[],createdAt:Date.now()});matrixLogLine(`${t('matrixSent')}: ${u.username}`,'success');renderMatrixChat(u.id);return;}
  if(['open','read'].includes(h)){const s=matrixFindStory(arg); if(!s){matrixLogLine(t('matrixNoStory'),'error');return;} location.href=`story.html?id=${encodeURIComponent(String(s.id))}`;return;}
  if(['create','new'].includes(h)){if(!arg){renderMatrixScreen('create');return;} const me=matrixUser(); if(!me){matrixLogLine(t('matrixNeedLogin'),'error');return;} const parts=arg.split('|').map(x=>x.trim()); const story={id:uid(),title:parts[0]||'Untitled',genre:parts[1]||'Drama',description:parts[2]||'',cover:'',creatorId:String(me.id),createdAt:Date.now(),participants:[String(me.id)],paragraphs:[],chat:[]}; setActiveStories([story,...activeStories()]);matrixLogLine(`${t('matrixCreated')}: ${story.title}`,'success');renderMatrixScreen('stories');return;}
  if(['settings','config','настройки'].includes(h)){location.href='settings.html';return;}
  matrixLogLine(t('matrixCommandHelp'),'error');
}

/* ===== ver55: friend requests, separate Friends/Chats buttons, chat lock ===== */
Object.assign(I18N.en,{
  friendsPageText:'Accept friend requests before private chats become available.',
  friendRequestsTitle:'Friend requests',outgoingRequestsTitle:'Sent requests',myFriends:'My friends',findUsers:'Find users',searchUsersPlaceholder:'Search users',
  sendFriendRequest:'Send request',requestSent:'Request sent',acceptFriend:'Accept',declineFriend:'Decline',cancelRequest:'Cancel request',
  friendRequestSent:'Friend request sent.',friendRequestAccepted:'Friend request accepted.',friendRequestDeclined:'Friend request declined.',friendRequestCancelled:'Friend request cancelled.',
  noIncomingRequests:'No incoming requests.',noOutgoingRequests:'No sent requests.',noFriendsYet:'No friends yet.',
  chatRequiresFriend:'Add each other as friends to chat.',chatLockedTitle:'Chat locked',chatLockedText:'Private messages are available only after the other user accepts your friend request.',noFriendsForChat:'No friends yet. Add a user and wait for them to accept the request.',
  matrixRequestSent:'Friend request sent. The user must accept it before chat opens.',matrixRequestIncoming:'This user sent you a friend request. Accept it first.',matrixFriendsOnly:'Private chat is available only for accepted friends.'
});
Object.assign(I18N.ru||{}, {
  friendsPageText:'Примите заявку в друзья, прежде чем откроется личная переписка.',
  friendRequestsTitle:'Заявки в друзья',outgoingRequestsTitle:'Отправленные заявки',myFriends:'Мои друзья',findUsers:'Найти пользователей',searchUsersPlaceholder:'Поиск пользователей',
  sendFriendRequest:'Отправить заявку',requestSent:'Заявка отправлена',acceptFriend:'Принять',declineFriend:'Отклонить',cancelRequest:'Отменить заявку',
  friendRequestSent:'Заявка в друзья отправлена.',friendRequestAccepted:'Заявка в друзья принята.',friendRequestDeclined:'Заявка отклонена.',friendRequestCancelled:'Заявка отменена.',
  noIncomingRequests:'Входящих заявок нет.',noOutgoingRequests:'Отправленных заявок нет.',noFriendsYet:'Друзей пока нет.',
  chatRequiresFriend:'Для переписки нужно быть друзьями.',chatLockedTitle:'Чат закрыт',chatLockedText:'Личные сообщения доступны только после того, как другой пользователь примет вашу заявку в друзья.',noFriendsForChat:'Друзей пока нет. Добавьте пользователя и дождитесь принятия заявки.',
  matrixRequestSent:'Заявка в друзья отправлена. Пользователь должен принять её, чтобы открыть чат.',matrixRequestIncoming:'Этот пользователь отправил вам заявку. Сначала примите её.',matrixFriendsOnly:'Личная переписка доступна только для подтверждённых друзей.'
});
Object.assign(I18N.pt||{}, {
  friendsPageText:'Aceita pedidos de amizade antes de as mensagens privadas ficarem disponíveis.',
  friendRequestsTitle:'Pedidos de amizade',outgoingRequestsTitle:'Pedidos enviados',myFriends:'Os meus amigos',findUsers:'Encontrar utilizadores',searchUsersPlaceholder:'Pesquisar utilizadores',
  sendFriendRequest:'Enviar pedido',requestSent:'Pedido enviado',acceptFriend:'Aceitar',declineFriend:'Recusar',cancelRequest:'Cancelar pedido',
  friendRequestSent:'Pedido de amizade enviado.',friendRequestAccepted:'Pedido de amizade aceite.',friendRequestDeclined:'Pedido recusado.',friendRequestCancelled:'Pedido cancelado.',
  noIncomingRequests:'Sem pedidos recebidos.',noOutgoingRequests:'Sem pedidos enviados.',noFriendsYet:'Ainda não tens amigos.',
  chatRequiresFriend:'É preciso serem amigos para conversar.',chatLockedTitle:'Chat bloqueado',chatLockedText:'As mensagens privadas só ficam disponíveis depois de o outro utilizador aceitar o pedido de amizade.',noFriendsForChat:'Ainda não tens amigos. Adiciona um utilizador e espera que aceite o pedido.',
  matrixRequestSent:'Pedido de amizade enviado. O utilizador tem de aceitar antes de abrir o chat.',matrixRequestIncoming:'Este utilizador enviou-te um pedido. Aceita primeiro.',matrixFriendsOnly:'O chat privado só está disponível entre amigos confirmados.'
});

function friendRequests(){return read('friendRequests',[])}
function setFriendRequests(v){write('friendRequests',v)}
function pendingFriendRequests(){return friendRequests().filter(r=>r.status==='pending')}
function requestById(id){return friendRequests().find(r=>String(r.id)===String(id))||null}
function outgoingFriendRequestTo(from,to){return pendingFriendRequests().find(r=>String(r.from)===String(from)&&String(r.to)===String(to))||null}
function incomingFriendRequestFrom(to,from){return pendingFriendRequests().find(r=>String(r.to)===String(to)&&String(r.from)===String(from))||null}
function incomingFriendRequests(userId){return pendingFriendRequests().filter(r=>String(r.to)===String(userId))}
function outgoingFriendRequests(userId){return pendingFriendRequests().filter(r=>String(r.from)===String(userId))}
function areFriends(a,b){const user=getUserById(a);return !!user && (user.friends||[]).some(id=>String(id)===String(b))}
function friendshipStatus(a,b){if(String(a)===String(b))return 'self';if(areFriends(a,b))return 'friends';if(outgoingFriendRequestTo(a,b))return 'outgoing';if(incomingFriendRequestFrom(a,b))return 'incoming';return 'none'}
function removeFriendship(a,b){
  const list=users();
  const ia=list.findIndex(u=>String(u.id)===String(a));
  const ib=list.findIndex(u=>String(u.id)===String(b));
  if(ia<0||ib<0)return false;
  list[ia]={...list[ia],friends:(list[ia].friends||[]).map(String).filter(x=>x!==String(b))};
  list[ib]={...list[ib],friends:(list[ib].friends||[]).map(String).filter(x=>x!==String(a))};
  setUsers(list);
  if(String(currentUser()?.id)===String(a))setCurrentUser(list[ia]);
  if(String(currentUser()?.id)===String(b))setCurrentUser(list[ib]);
  setFriendRequests(friendRequests().filter(r=>!([String(r.from),String(r.to)].includes(String(a))&&[String(r.from),String(r.to)].includes(String(b)))));
  return true;
}
function addMutualFriend(a,b){
  const list=users();
  const ia=list.findIndex(u=>String(u.id)===String(a));
  const ib=list.findIndex(u=>String(u.id)===String(b));
  if(ia<0||ib<0)return false;
  const add=(u,id)=>({...u,friends:[...new Set([...(u.friends||[]).map(String),String(id)])]});
  list[ia]=add(list[ia],b); list[ib]=add(list[ib],a);
  setUsers(list);
  if(String(currentUser()?.id)===String(a))setCurrentUser(list[ia]);
  if(String(currentUser()?.id)===String(b))setCurrentUser(list[ib]);
  return true;
}
function sendFriendRequest(from,to){
  from=String(from);to=String(to);
  if(!from||!to||from===to)return false;
  if(areFriends(from,to))return true;
  if(outgoingFriendRequestTo(from,to))return true;
  if(incomingFriendRequestFrom(from,to))return false;
  const list=friendRequests().filter(r=>!(String(r.from)===from&&String(r.to)===to&&r.status==='pending'));
  list.push({id:uid(),from,to,status:'pending',createdAt:Date.now()});
  setFriendRequests(list);
  return true;
}
function acceptFriendRequest(id){
  const req=requestById(id); if(!req||req.status!=='pending')return false;
  addMutualFriend(req.from,req.to);
  setFriendRequests(friendRequests().map(r=>String(r.id)===String(id)?{...r,status:'accepted',answeredAt:Date.now()}:r));
  return true;
}
function declineFriendRequest(id){const req=requestById(id); if(!req)return false;setFriendRequests(friendRequests().map(r=>String(r.id)===String(id)?{...r,status:'declined',answeredAt:Date.now()}:r));return true}
function cancelFriendRequest(id){const req=requestById(id); if(!req)return false;setFriendRequests(friendRequests().map(r=>String(r.id)===String(id)?{...r,status:'cancelled',answeredAt:Date.now()}:r));return true}
function setFriendship(a,b,enabled){return enabled?sendFriendRequest(a,b):removeFriendship(a,b)}
function canMessage(a,b){return areFriends(a,b)}
function toggleFriend(a,b){return areFriends(a,b)?removeFriendship(a,b):sendFriendRequest(a,b)}

nav=function(){
  const u=currentUser();const p=pageName();
  const logged=`<a class="nav-link ${p==='index.html'?'active':''}" href="index.html">${icon('house-door')}<span>${t('home')}</span></a><a class="nav-link ${p==='stories.html'?'active':''}" href="stories.html">${icon('book')}<span>${t('stories')}</span></a><a class="nav-link ${p==='create.html'?'active':''}" href="create.html">${icon('pen')}<span>${t('create')}</span></a><a class="nav-link ${p==='friends.html'?'active':''}" href="friends.html">${icon('people')}<span>${t('friends')}</span></a><a class="nav-link ${p==='messenger.html'?'active':''}" href="messenger.html">${icon('chat-dots')}<span>${t('messages')}</span></a><a class="nav-link ${p==='settings.html'?'active':''}" href="settings.html">${icon('gear')}<span>${t('settings')}</span></a>`;
  const guest=`<a class="nav-link ${p==='login.html'?'active':''}" href="login.html">${icon('box-arrow-in-right')}<span>${t('login')}</span></a><a class="nav-link ${p==='register.html'?'active':''}" href="register.html">${icon('person-plus')}<span>${t('register')}</span></a>`;
  return `<header class="nav"><div class="container nav-inner"><a class="brand" href="index.html"><div class="brand-mark logo-mark"><img class="site-logo-img" src="assets/img/site-logo-icon.png" alt="Collaborative Stories"></div><div class="brand-name"><strong>${t('appTitle')}</strong><br><span class="muted small">${t('tagline')}</span></div></a><nav class="nav-links">${u?logged:guest}</nav><div class="nav-actions"><div class="lang-select"><button class="icon-btn lang-toggle" id="langBtn" title="${t('language')}"><span id="langFlag">${flagIcon(lang())}</span><span id="langLabel">${LANGS[lang()].label}</span><i class="bi bi-chevron-down"></i></button><div class="lang-menu hidden" id="langMenu">${Object.entries(LANGS).map(([k,v])=>`<button class="lang-option ${k===lang()?'active':''}" data-lang="${k}"><span>${flagIcon(k)}</span><strong>${v.label}</strong><span class="muted small">${v.name||''}</span></button>`).join('')}</div></div><button class="icon-btn" id="themeBtn" title="${t('theme')}">${icon('palette2')}</button>${u?`<a class="profile-chip" href="${profileUrl(u.id)}">${avatar(u)}<span>${esc(u.username||t('profilePage'))}</span></a><button class="btn ghost" id="logoutBtn">${icon('box-arrow-right')}<span>${t('exit')}</span></button>`:`<a class="btn primary" href="register.html">${icon('stars')}<span>${t('start')}</span></a>`}</div></div></header>`
}

function matrixUserItemHTML(u,me=matrixUser()){
  const self=me&&String(u.id)===String(me.id);const st=me?friendshipStatus(me.id,u.id):'none';
  let friendBtn='';
  if(!self){
    if(st==='friends') friendBtn=`<button class="btn danger" data-matrix-remove-friend="${esc(String(u.id))}">${t('removeFriend')}</button>`;
    else if(st==='incoming') friendBtn=`<button class="btn primary" data-matrix-accept-request="${esc(String(u.id))}">${t('acceptFriend')}</button>`;
    else if(st==='outgoing') friendBtn=`<button class="btn soft" disabled>${t('requestSent')}</button>`;
    else friendBtn=`<button class="btn primary" data-matrix-add-friend="${esc(String(u.id))}">${t('sendFriendRequest')}</button>`;
  }
  return `<article class="matrix-item user"><div class="row">${avatar(u)}<div><strong>${esc(u.username||'Writer')}</strong><small>${esc(u.bio||u.email||'')}</small></div></div><div class="matrix-actions mini"><button class="btn soft" data-matrix-link="profile.html?id=${encodeURIComponent(String(u.id))}">${t('openProfile')}</button>${friendBtn}${!self&&st==='friends'?`<button class="btn soft" data-matrix-chat-user="${esc(String(u.id))}">${t('matrixChat')}</button>`:''}</div></article>`;
}
function matrixFriendsHTML(){const me=matrixUser();const incoming=incomingFriendRequests(me?.id||'');const outgoing=outgoingFriendRequests(me?.id||'');const friends=(me?.friends||[]).map(getUserById).filter(Boolean);return `<div class="matrix-card"><h2>${t('matrixFriends')}</h2></div><div class="matrix-list">${incoming.map(r=>matrixUserItemHTML(getUserById(r.from),me)).join('')}${friends.map(u=>matrixUserItemHTML(u,me)).join('')}${outgoing.map(r=>matrixUserItemHTML(getUserById(r.to),me)).join('')||(!incoming.length&&!friends.length&&!outgoing.length?`<div class="matrix-empty">${t('noFriendsYet')}</div>`:'')}</div>`;}
function matrixMessagesHTML(){const me=matrixUser();const friends=(me?.friends||[]).map(getUserById).filter(Boolean);return `<div class="matrix-card"><h2>${t('matrixMessages')}</h2><p>${t('chatLockedText')}</p></div><div class="matrix-list">${friends.map(u=>{const msgs=messagesForPair(me.id,u.id);const last=msgs[msgs.length-1];return `<article class="matrix-item user"><div class="row">${avatar(u)}<div><strong>${esc(u.username||'Writer')}</strong><small>${last?esc(last.text||t('media')):t('matrixNoSignals')}</small></div></div><div class="matrix-actions mini"><button class="btn primary" data-matrix-chat-user="${esc(String(u.id))}">${t('matrixChat')}</button><button class="btn soft" data-matrix-link="messenger.html?user=${encodeURIComponent(String(u.id))}">${t('messages')}</button></div></article>`}).join('')||`<div class="matrix-empty">${t('noFriendsForChat')}</div>`}</div>`;}
function renderMatrixChat(userId){const u=getUserById(userId);const me=matrixUser();if(!u||!me){matrixLogLine(t('matrixNoUser'),'error');return;}if(!areFriends(me.id,u.id)){matrixLogLine(friendshipStatus(me.id,u.id)==='incoming'?t('matrixRequestIncoming'):t('matrixFriendsOnly'),'error');qs('#matrixScreen').innerHTML=matrixProfileHTML(u.id);return;}window.__matrixState.screen='messages';window.__matrixState.selectedUserId=String(userId);const msgs=messagesForPair(me.id,u.id);qs('#matrixScreen').innerHTML=`<div class="matrix-chat-panel"><header class="matrix-chat-head"><div class="row">${avatar(u)}<div><strong>${esc(u.username||'Writer')}</strong><small>${t('online')}</small></div></div><button class="btn soft" data-matrix-link="profile.html?id=${encodeURIComponent(String(u.id))}">${t('openProfile')}</button></header><div class="matrix-chat-list">${msgs.map(m=>`<div class="matrix-chat-msg ${String(m.from)===String(me.id)?'mine':''}"><strong>${String(m.from)===String(me.id)?t('matrixYou'):esc(userName(m.from))}</strong><p>${esc(m.text||t('media'))}</p><small>${new Date(m.createdAt||Date.now()).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</small></div>`).join('')||`<div class="matrix-empty">${t('noMessagesYet')}</div>`}</div><form id="matrixInlineChatForm" class="matrix-chat-form" data-chat-user="${esc(String(u.id))}"><input class="input" name="message" autocomplete="off" placeholder="${esc(t('matrixTypeMessage'))}"><button class="btn primary" type="submit"><i class="bi bi-send"></i>${t('send')}</button></form></div>`;setTimeout(()=>qs('#matrixInlineChatForm input')?.focus(),50);}
function matrixSendInlineChat(form){const me=matrixUser();const id=form.dataset.chatUser;const input=form.querySelector('input[name="message"]');const text=(input?.value||'').trim();if(!me||!id||!text)return;if(!areFriends(me.id,id)){matrixLogLine(t('matrixFriendsOnly'),'error');return;}saveDirectMessage({id:uid(),pair:dmPair(me.id,id),from:String(me.id),to:String(id),text,media:[],createdAt:Date.now()});input.value='';matrixLogLine(t('matrixSent'),'success');renderMatrixChat(id);}
function matrixToggleFriend(id){const me=matrixUser();if(!me)return;const st=friendshipStatus(me.id,id);if(st==='friends'){removeFriendship(me.id,id);matrixLogLine(t('friendRemoved'),'success');}else if(st==='incoming'){const req=incomingFriendRequestFrom(me.id,id);if(req)acceptFriendRequest(req.id);matrixLogLine(t('friendRequestAccepted'),'success');}else if(st==='outgoing'){matrixLogLine(t('requestSent'),'info');}else{sendFriendRequest(me.id,id);matrixLogLine(t('matrixRequestSent'),'success');}renderMatrixScreen(window.__matrixState.screen||'users');}
const __oldBindMatrixUIVer55=bindMatrixUI;
bindMatrixUI=function(){__oldBindMatrixUIVer55();const screen=qs('#matrixScreen');if(!screen||screen.dataset.ver55Bound)return;screen.dataset.ver55Bound='yes';screen.addEventListener('click',e=>{const acc=e.target.closest('[data-matrix-accept-request]');if(acc){const req=incomingFriendRequestFrom(matrixUser().id,acc.dataset.matrixAcceptRequest);if(req)acceptFriendRequest(req.id);matrixLogLine(t('friendRequestAccepted'),'success');renderMatrixScreen(window.__matrixState.screen||'friends');return;}const rem=e.target.closest('[data-matrix-remove-friend]');if(rem){removeFriendship(matrixUser().id,rem.dataset.matrixRemoveFriend);matrixLogLine(t('friendRemoved'),'success');renderMatrixScreen(window.__matrixState.screen||'friends');return;}})}
const __oldRunMatrixCommandVer55=runMatrixCommand;
runMatrixCommand=function(raw){const cmd=raw.trim();const [head,...rest]=cmd.split(/\s+/);const h=(head||'').toLowerCase();const arg=rest.join(' ');if(['add','friend'].includes(h)){const u=matrixFindUser(arg);if(!u){matrixLogLine(t('matrixNoUser'),'error');return;}matrixToggleFriend(u.id);return;}if(['msg','send'].includes(h)){const [who,...words]=rest;const u=matrixFindUser(who);const text=words.join(' ');if(!u){matrixLogLine(t('matrixNoUser'),'error');return;}if(!areFriends(matrixUser()?.id,u.id)){matrixLogLine(t('matrixFriendsOnly'),'error');return;}if(!text){renderMatrixChat(u.id);return;}saveDirectMessage({id:uid(),pair:dmPair(matrixUser().id,u.id),from:String(matrixUser().id),to:String(u.id),text,media:[],createdAt:Date.now()});matrixLogLine(`${t('matrixSent')}: ${u.username}`,'success');renderMatrixChat(u.id);return;}__oldRunMatrixCommandVer55(raw)}
