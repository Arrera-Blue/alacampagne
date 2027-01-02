Name:           alacampagne
Version:        1.1.0
Release:        2%{?dist}
Summary:        Constituer des collections d'animaux selon une quantité donnée
Summary(fr):    Constituer des collections d'animaux selon une quantité donnée

License:        GPL-3.0-or-later
# Upstream: https://framagit.org/philippe-dpt35/alacampagne
URL:            https://github.com/Arrera-Blue/alacampagne
Source0:        %{name}-%{version}.tar.gz

BuildArch:      noarch
BuildRequires:  desktop-file-utils
Requires:       firefox
Recommends:     webapp-manager

%description
Adaptation du jeu "A la campagne" de la compilation d'applications Clicmenu.
L'activité consiste à constituer des collections d'objets selon une quantité donnée,
de 1 à 10 ou de 10 à 20.

%description -l fr
Adaptation du jeu "À la campagne" de la compilation d'applications Clicmenu.
L'activité consiste à constituer des collections d'animaux selon une quantité donnée,
de 1 à 10 ou de 10 à 20.

%prep
%autosetup -n %{name}-%{version}

%build
# Aucun binaire à compiler (assets web HTML/JS/CSS statiques)

%install
# Création des répertoires
mkdir -p %{buildroot}%{_datadir}/%{name}/img
mkdir -p %{buildroot}%{_bindir}
mkdir -p %{buildroot}%{_datadir}/applications
mkdir -p %{buildroot}%{_datadir}/pixmaps
mkdir -p %{buildroot}%{_datadir}/icons/hicolor/64x64/apps
mkdir -p %{buildroot}%{_sysconfdir}/xdg/autostart
mkdir -p %{buildroot}%{_sysconfdir}/skel/.local/share/applications

# 1. Fichiers de l'application web
cp -a index.html alacampagne.js alacampagne.css dialogbox.js dialogbox.css normalize.css %{buildroot}%{_datadir}/%{name}/
cp -a img/* %{buildroot}%{_datadir}/%{name}/img/

# 2. Scripts d'exécution et d'initialisation WebApp
install -p -m 0755 a-la-campagne %{buildroot}%{_bindir}/a-la-campagne
install -p -m 0755 alacampagne-webapp-init %{buildroot}%{_bindir}/alacampagne-webapp-init

# 3. Raccourcis desktop et intégration WebApp Manager
desktop-file-install \
    --dir=%{buildroot}%{_datadir}/applications \
    webapp-alacampagne.desktop

desktop-file-install \
    --dir=%{buildroot}%{_sysconfdir}/xdg/autostart \
    alacampagne-webapp-init.desktop

install -p -m 0644 webapp-alacampagne.desktop %{buildroot}%{_sysconfdir}/skel/.local/share/applications/webapp-alacampagne.desktop

# 4. Icônes (pixmaps et thème hicolor pour les docks)
install -p -m 0644 alacampagne.png %{buildroot}%{_datadir}/pixmaps/%{name}.png
install -p -m 0644 alacampagne.png %{buildroot}%{_datadir}/icons/hicolor/64x64/apps/%{name}.png

%check
desktop-file-validate %{buildroot}%{_datadir}/applications/webapp-alacampagne.desktop
desktop-file-validate %{buildroot}%{_sysconfdir}/xdg/autostart/alacampagne-webapp-init.desktop

%files
%license LICENSE
%doc readme.md
%{_bindir}/a-la-campagne
%{_bindir}/alacampagne-webapp-init
%{_datadir}/%{name}
%{_datadir}/applications/webapp-alacampagne.desktop
%{_sysconfdir}/xdg/autostart/alacampagne-webapp-init.desktop
%{_sysconfdir}/skel/.local/share/applications/webapp-alacampagne.desktop
%{_datadir}/pixmaps/%{name}.png
%{_datadir}/icons/hicolor/64x64/apps/%{name}.png

%changelog
* Sat Jan 02 2027 Baptiste <baptiste.pauchet@arrera-software.fr> - 1.1.0-2
- Version alignée sur celle publiée dans COPR (1.1.0-1), pour que dnf voie ce paquet
  comme plus récent lors du passage au dépôt repos.arrera-software.fr

* Sat Nov 21 2026 Baptiste <baptiste.pauchet@arrera-software.fr> - 1.0.0-1
- Intégration dock avec remotingname Wayland et thème d'icônes hicolor
