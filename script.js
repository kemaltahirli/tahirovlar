const familyTree = {
    id: 'isa', name: 'İsa Tahirov', dates: 'X - X', ata: 'Böyük Ata', ana: 'Böyük Ana', story: 'Tahirovlar nəslinin ulu babası.', photos: [],
    children: [
        {
            id: 'tahar', name: 'Tahar Tahirov', dates: 'X - X', ata: 'İsa Tahirov', ana: 'X', story: 'Tahar Tahirovun hekayəsi.', photos: [],
            children: [
                { id: 'huseyn', name: 'Hüseyin Tahirov', dates: 'X', ata: 'Tahar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                {
                    id: 'ibrahim', name: 'İbrahim Tahirov', dates: 'X', ata: 'Tahar Tahirov', ana: 'X', story: '...', photos: [],
                    children: [
                        {
                            id: 'elesref', name: 'Ələşrəf Tahirov', dates: 'X', ata: 'İbrahim Tahirov', ana: 'Nəzəni Tahirova', story: '...', photos: [],
                            children: [
                                {
                                    id: 'mels', name: 'Mels Tahirov', dates: '16.12.1939 - 07.06.2018', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: ['fotolar/mels.jpg'],
                                    children: [
                                        { id: 'mels_1', name: 'İntiqam Tahirov', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mels_2', name: 'İntizam Tahirov', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mels_3', name: 'Tahir Tahirov', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mels_4', name: 'Ələşrəf Tahirov', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mels_5', name: 'Rəşadət Tahirov', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mels_6', name: 'Mətanət Tahirova (Ələkbərova)', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mels_7', name: 'Lətafət Tahirov (X)', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mels_8', name: 'Gülafət Tahirova (Əliyeva)', dates: 'X', ata: 'Mels Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'camal', name: 'Camal Tahirov', dates: '01.07.1943 - 22.12.2022', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'camal_1', name: 'Nicat Tahirov', dates: 'X', ata: 'Camal Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'camal_2', name: 'Calal Tahirov', dates: 'X', ata: 'Camal Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'camal_3', name: 'Rəqibə Tahirova (X)', dates: 'X', ata: 'Camal Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'camal_4', name: 'Sücahət Tahirova (X)', dates: 'X', ata: 'Camal Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'camal_5', name: 'Aynur Tahirova (X)', dates: 'X', ata: 'Camal Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'camal_6', name: 'Nəzəni Tahirova (X)', dates: 'X', ata: 'Camal Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'kamal', name: 'Kamal Tahirov', dates: '31.12.1946 - 10.02.2004', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: ['fotolar/1.jpeg'],
                                    children: [
                                        { id: 'kamal_1', name: 'Kəmaləddin Tahirov', dates: '26.06.1986', ata: 'Kamal Tahirov', ana: 'Səkinə Tahirova', story: '...', photos: [], children: [] },
                                        { id: 'kamal_2', name: 'Niyaməddin Tahirov', dates: '13.12.1988', ata: 'Kamal Tahirov', ana: 'Səkinə Tahirova', story: '...', photos: [], children: [] },
                                        { id: 'kamal_3', name: 'Cəmilə Tahirova (Novruzova)', dates: '29.08.1980', ata: 'Kamal Tahirov', ana: 'Səkinə Tahirova', story: '...', photos: [], children: [] },
                                        { id: 'kamal_4', name: 'Sahibə Tahirova (Şirəliyeva)', dates: '25.01.1982', ata: 'Kamal Tahirov', ana: 'Səkinə Tahirova', story: '...', photos: [], children: [] },
                                        { id: 'kamal_5', name: 'Gülnarə Tahirova', dates: '24.07.1983', ata: 'Kamal Tahirov', ana: 'Səkinə Tahirova', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'mubariz', name: 'Mübariz Tahirov', dates: '01.06.1950 - 02.24.2019', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'mubariz_1', name: 'Cəsarət Tahirov', dates: 'X', ata: 'Mübariz Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mubariz_2', name: 'Səxavət Tahirov', dates: 'X', ata: 'Mübariz Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mubariz_3', name: 'Ruhəngiz Tahirova (X)', dates: 'X', ata: 'Mübariz Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mubariz_4', name: 'Gülputa Tahirova (X)', dates: 'X', ata: 'Mübariz Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'mubariz_5', name: 'Firəngiz Tahirova (X)', dates: 'X', ata: 'Mübariz Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'ramiz', name: 'Ramiz Tahirov', dates: 'X', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'ramiz_1', name: 'Ramil Tahirova', dates: 'X', ata: 'Ramiz Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ramiz_2', name: 'Rəşad Tahirov', dates: 'X', ata: 'Ramiz Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ramiz_3', name: 'Səbinə Tahirova', dates: 'X', ata: 'Ramiz Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'nizami', name: 'Nizami Tahirov', dates: 'X', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'nizami_1', name: 'Şahin Tahirov', dates: 'X', ata: 'Nizami Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'nizami_2', name: 'Anar Tahirov', dates: 'X', ata: 'Nizami Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'nizami_3', name: 'Könül Tahirova (X)', dates: 'X', ata: 'Nizami Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'nizami_4', name: 'Günay Tahirova (X)', dates: 'X', ata: 'Nizami Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'bextiyar', name: 'Bəxtiyar Tahirov', dates: 'X', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'bextiyar_1', name: 'Elməddin Tahirov', dates: 'X', ata: 'Bəxtiyar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'bextiyar_2', name: 'Rəqiyyə Tahirova (X)', dates: 'X', ata: 'Bəxtiyar Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'etibar', name: 'Ehtibar Tahirov', dates: '17.09.1958', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'etibar_1', name: 'Nail Tahirov', dates: 'X', ata: 'Ehtibar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'etibar_2', name: 'Şəfaqət Tahirova (X)', dates: 'X', ata: 'Ehtibar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'etibar_3', name: 'Rahibə Tahirova (X)', dates: 'X', ata: 'Ehtibar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'etibar_4', name: 'Nahidə Tahirova (X)', dates: 'X', ata: 'Ehtibar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'etibar_5', name: 'Fərqanə Tahirova (X)', dates: 'X', ata: 'Ehtibar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'etibar_6', name: 'Səidə Tahirova (X)', dates: 'X', ata: 'Ehtibar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'etibar_7', name: 'Nəhayət Tahirova (X)', dates: 'X', ata: 'Ehtibar Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'ixtiyar', name: 'İxtiyar Tahirov', dates: 'X', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'ixtiyar_1', name: 'Emin Tahirov', dates: 'X', ata: 'İxtiyar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ixtiyar_2', name: 'Elvin Tahirov', dates: 'X', ata: 'İxtiyar Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ixtiyar_3', name: 'Malik Tahirova', dates: 'X', ata: 'İxtiyar Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'ildirim', name: 'İldırım Tahirov', dates: 'X', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'ildirim_1', name: 'Elşən Tahirov', dates: 'X', ata: 'İldırım Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ildirim_2', name: 'Yeganə Tahirova', dates: 'X', ata: 'İldırım Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ildirim_3', name: 'Aypara Tahirova (X)', dates: 'X', ata: 'İldırım Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ildirim_4', name: 'İlhamə Tahirova (X)', dates: 'X', ata: 'İldırım Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ildirim_5', name: 'Aytəkin Tahirova (X)', dates: 'X', ata: 'İldırım Tahirov', ana: 'X', story: '...', photos: [], children: [] },
                                        { id: 'ildirim_6', name: 'Gültəkin Tahirova (X)', dates: 'X', ata: 'İldırım Tahirov', ana: 'X', story: '...', photos: [], children: [] }
                                    ]
                                },
                                {
                                    id: 'arzu', name: 'Arzu', dates: 'X', ata: 'Ələşrəf Tahirov', ana: 'Rübabə Tahirova', story: '...', photos: [],
                                    children: [
                                        { id: 'arzu_1', name: 'Eyvaz Tahirova', dates: 'X', ata: 'X', ana: 'Arzu', story: '...', photos: [], children: [] },
                                        { id: 'arzu_2', name: 'Təranə Tahirova (X)', dates: 'X', ata: 'X', ana: 'Arzu', story: '...', photos: [], children: [] },
                                        { id: 'arzu_3', name: 'Nuranə Tahirova (X)', dates: 'X', ata: 'X', ana: 'Arzu', story: '...', photos: [], children: [] }
                                    ]
                                }

                            ]
                        },
                        { id: 'calal', name: 'Calal Tahirov', dates: 'X', ata: 'İbrahim Tahirov', ana: 'Nəzəni Tahirova', story: '...', photos: [], children: [] },
                        {
                            id: 'zinyet', name: 'Zinyət Tahirova (Nəcəfova)', dates: 'X', ata: 'İbrahim Tahirov', ana: 'Nəzəni Tahirova', story: '...', photos: [],
                            children: [
                                { id: 'qenimet', name: 'Qənimət Nəcəfov', dates: 'X', ata: 'Zinyət', ana: 'X', story: '...', photos: [] },
                                { id: 'neymet', name: 'Neymət Nəcəfov', dates: 'X', ata: 'Zinyət', ana: 'X', story: '...', photos: [] },
                                { id: 'entiqe', name: 'Əntiqə Nəcəfova (X)', dates: 'X', ata: 'Zinyət', ana: 'X', story: '...', photos: [] },
                                { id: 'mehliqe', name: 'Məhliqə Nəcəfova (Tahirova)', dates: 'X', ata: 'Zinyət', ana: 'X', story: '...', photos: [] },
                                { id: 'tofiqe', name: 'Tofiqə Nəcəfova (X)', dates: 'X', ata: 'Zinyət', ana: 'X', story: '...', photos: [] },
                                { id: 'agca', name: 'Ağça Nəcəfova (X)', dates: 'X', ata: 'Zinyət', ana: 'X', story: '...', photos: [] }
                            ]
                        },
                        {
                            id: 'reqiye', name: 'Rəqiyə Tahirova (X)', dates: 'X', ata: 'İbrahim', ana: 'Nəzəni Tahirova', story: '...', photos: [],
                            children: [
                                { id: 'yusuf', name: 'Yusuf', dates: 'X', ata: 'Rəqiyə', ana: 'X', story: '...', photos: [] },
                                { id: 'yaqub', name: 'Yaqub', dates: 'X', ata: 'Rəqiyə', ana: 'X', story: '...', photos: [] },
                                { id: 'zeros', name: 'Zəroş', dates: 'X', ata: 'Rəqiyə', ana: 'X', story: '...', photos: [] }
                            ]
                        }
                    ]
                },
                {
                    id: 'abdullah', name: 'Abdullah Tahirov', dates: 'X', ata: 'Tahar Tahirov', ana: 'X', story: '...', photos: [],
                    children: [
                        {
                            id: 'nesrullah', name: 'Nəsrullah Tahirov', dates: 'X', ata: 'Abdullah Tahirov', ana: 'X', story: '...', photos: [],
                            children: [
                                {
                                    id: 'fetullah', name: 'Fətullah Tahirov', dates: 'X', ata: 'Nəsrullah Tahirov', ana: 'X', story: '...', photos: [],
                                    children: [
                                        { id: 'musa', name: 'Musa Tahirov', dates: 'X', ata: 'Fətullah Tahirov', ana: 'X', story: '...', photos: [] },
                                        { id: 'sirvan', name: 'Şirvan Tahirov', dates: 'X', ata: 'Fətullah Tahirov', ana: 'X', story: '...', photos: [] },
                                        { id: 'emir', name: 'Əmir Tahirov', dates: 'X', ata: 'Fətullah Tahirov', ana: 'X', story: '...', photos: [] }
                                    ]
                                },
                                {
                                    id: 'abdullah_n', name: 'Abdullah Tahirov', dates: 'X', ata: 'Nəsrullah Tahirov', ana: 'X', story: '...', photos: [],
                                    children: [
                                        { id: 'rafik', name: 'Rafik Tahirov', dates: 'X', ata: 'Abdullah Tahirov', ana: 'X', story: '...', photos: [] },
                                        { id: 'habil', name: 'Habil Tahirov', dates: 'X', ata: 'Abdullah Tahirov', ana: 'X', story: '...', photos: [] }
                                    ]
                                },
                                { id: 'batum', name: 'Batum Tahirova (X)', dates: 'X', ata: 'Nəsrullah Tahirov', ana: 'X', story: '...', photos: [] },
                                { id: 'xosqedem', name: 'Xoşqədəm Tahirova (X)', dates: 'X', ata: 'Nəsrullah Tahirov', ana: 'X', story: '...', photos: [] },
                                { id: 'fatma', name: 'Fatma Tahirova (X)', dates: 'X', ata: 'Nəsrullah Tahirov', ana: 'X', story: '...', photos: [] },
                                { id: 'gulbetin', name: 'Gülabətin Tahirova (X)', dates: 'X', ata: 'Nəsrullah Tahirov', ana: 'X', story: '...', photos: [] }                            ]
                        }
                    ]
                },
                { id: 'qumru', name: 'Qumru Tahirova', dates: 'X', ata: 'Tahar', ana: 'X', story: '...', photos: [], children: [] }
            ]
        }
    ]
};

let pathStack = [familyTree];
let clickTimer = null;
let introTransitionStarted = false;

const STATE_KEY = 'tahirov_sayfa_durumu';

let currentState = {
    introDone: false,
    section: 'main-page',
    pathIds: [familyTree.id],
    memberId: null,
    detailTab: null
};

function savePageState() {
    currentState.pathIds = pathStack.map(member => member.id);
    try {
        sessionStorage.setItem(STATE_KEY, JSON.stringify(currentState));
    } catch (e) {}
}

function getSavedPageState() {
    try {
        const raw = sessionStorage.getItem(STATE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (e) {
        return null;
    }
}

function findMemberById(id, node = familyTree) {
    if (!id || !node) return null;
    if (node.id === id) return node;
    if (node.children) {
        for (const child of node.children) {
            const found = findMemberById(id, child);
            if (found) return found;
        }
    }
    return null;
}

function clearSearchInput() {
    const searchInput = document.getElementById('memberSearch');
    if (searchInput) searchInput.value = '';
}

function goToMain() {
    clearSearchInput();
    pathStack = [familyTree];
    currentState.memberId = null;
    currentState.detailTab = null;
    showSection('main-page');
    setTimeout(() => { loadMembers(familyTree.children); }, 400);
}

function updateNavigationButtons() {
    const backBtn = document.getElementById('back-btn');
    const homeBtn = document.getElementById('home-btn');
    if (!backBtn || !homeBtn) return;

    if (pathStack.length === 1) {
        backBtn.innerText = "Ana Sayfa";
        backBtn.onclick = goToMain;
        homeBtn.style.display = "none";
    } else {
        backBtn.innerText = "Geri Dön";
        backBtn.onclick = goBack;
        homeBtn.style.display = "block";
        homeBtn.onclick = goToMain;
    }
}

function renderMembersGrid(members) {
    const grid = document.getElementById('names-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const lastParent = pathStack[pathStack.length - 1];
    const topTitle = document.querySelector('.top-title');
    if (topTitle) topTitle.innerText = lastParent.name;
    updateNavigationButtons();

    (members || []).forEach(member => {
        const item = document.createElement('div');
        item.className = 'grid-item';
        item.onclick = () => {
            if (clickTimer == null) {
                clickTimer = setTimeout(() => {
                    clickTimer = null;
                    if (member.children && member.children.length > 0) {
                        pathStack.push(member);
                        savePageState();
                        loadMembers(member.children);
                    }
                }, 333);
            } else {
                clearTimeout(clickTimer);
                clickTimer = null;
                showMemberDetail(member);
            }
        };
        item.innerHTML = `<h3 class="member-name">${member.name}</h3><p class="member-dates">${member.dates || ''}</p><div class="member-parents-box" style="font-size: 0.8rem; line-height: 1.2; margin-top:5px;"><div>Ata: ${member.ata || '-'}</div><div>Ana: ${member.ana || '-'}</div></div>`;
        grid.appendChild(item);
    });
}

function loadMembers(members) {
    const grid = document.getElementById('names-grid');
    if (!grid) return;
    grid.classList.add('exit-animation');
    setTimeout(() => {
        grid.classList.remove('exit-animation');
        grid.classList.add('enter-animation');
        renderMembersGrid(members);
        setTimeout(() => grid.classList.remove('enter-animation'), 500);
    }, 300);
}

function goBack() {
    clearSearchInput();
    if (pathStack.length > 1) {
        pathStack.pop();
        savePageState();
        const lastParent = pathStack[pathStack.length - 1];
        loadMembers(lastParent.children || familyTree.children);
    } else {
        goToMain();
    }
}

function findPathToMember(targetId, node = familyTree, currentPath = []) {
    const newPath = [...currentPath, node];
    if (node.id === targetId) return newPath;
    if (node.children) {
        for (const child of node.children) {
            const found = findPathToMember(targetId, child, newPath);
            if (found) return found;
        }
    }
    return null;
}

function globalSearch() {
    const input = document.getElementById('memberSearch').value.trim().toLocaleLowerCase('az');
    if (input.length < 2) {
        renderMembersGrid(pathStack[pathStack.length - 1].children || familyTree.children);
        return;
    }

    const results = [];
    function searchRecursive(node) {
        if (node.name.toLocaleLowerCase('az').includes(input)) results.push(node);
        if (node.children) node.children.forEach(child => searchRecursive(child));
    }
    searchRecursive(familyTree);

    const grid = document.getElementById('names-grid');
    grid.innerHTML = '';

    if (results.length === 0) {
        grid.innerHTML = '<p style="color: #FFB347; font-size: 1.1rem;">Nəticə tapılmadı.</p>';
        return;
    }

    results.forEach(m => {
        const div = document.createElement('div');
        div.className = 'grid-item';
        div.onclick = () => {
            if (clickTimer == null) {
                clickTimer = setTimeout(() => {
                    clickTimer = null;
                    if (m.children && m.children.length > 0) {
                        const fullPath = findPathToMember(m.id);
                        if (fullPath) pathStack = fullPath;
                        clearSearchInput();
                        savePageState();
                        loadMembers(m.children);
                    } else {
                        showMemberDetail(m);
                    }
                }, 333);
            } else {
                clearTimeout(clickTimer);
                clickTimer = null;
                showMemberDetail(m);
            }
        };
        div.innerHTML = `<h3 class="member-name">${m.name}</h3><p class="member-dates">${m.dates || ''}</p><div class="member-parents-box" style="font-size: 0.8rem; line-height: 1.2; margin-top:5px;"><div>Ata: ${m.ata || '-'}</div><div>Ana: ${m.ana || '-'}</div></div>`;
        grid.appendChild(div);
    });
}

function fillMemberDetail(member) {
    document.getElementById('detail-name').innerText = member.name;
    document.getElementById('story-text').innerText = member.story;
    const photoContainer = document.getElementById('member-photos');
    photoContainer.innerHTML = '';
    (member.photos || []).forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.onclick = function() { zoomPhoto(this); };
        photoContainer.appendChild(img);
    });
}

function showMemberDetail(member) {
    fillMemberDetail(member);
    document.getElementById('detail-story')?.classList.add('hidden');
    document.getElementById('detail-photos')?.classList.add('hidden');
    currentState.memberId = member.id;
    currentState.detailTab = null;
    showSection('member-detail-page');
}

function showCustomAlert(message, type = 'success') {
    const modal = document.getElementById('custom-alert-modal');
    const icon = document.getElementById('alert-icon');
    const msg = document.getElementById('alert-message');
    if (!modal || !icon || !msg) return;
    msg.innerText = message;
    if (type === 'success') {
        icon.innerText = '✔';
        icon.style.color = '#FFB347';
    } else {
        icon.innerText = '✖';
        icon.style.color = '#ff4d4d';
    }
    modal.classList.remove('hidden');
}

function closeAlertModal() {
    const modalOverlay = document.getElementById('custom-alert-modal');
    const modalCard = modalOverlay.querySelector('.custom-modal-card');
    modalCard.classList.add('modal-closing');
    modalOverlay.style.opacity = '0';
    setTimeout(() => {
        modalOverlay.classList.add('hidden');
        modalCard.classList.remove('modal-closing');
        modalOverlay.style.opacity = '1';
    }, 300);
}

function startIntroTitleSequence(instantSkip = false) {
    if (introTransitionStarted) return;
    introTransitionStarted = true;

    currentState.introDone = true;
    currentState.section = 'main-page';
    savePageState();

    const treeVideo = document.getElementById('tree-video');
    const introTitle = document.getElementById('intro-title');
    const introScreen = document.getElementById('intro-screen');
    const skipBtn = document.getElementById('skip-intro-btn');

    if (skipBtn) skipBtn.style.display = 'none';

    const showTitle = () => {
        if (treeVideo) treeVideo.style.display = 'none';
        if (introTitle) {
            introTitle.style.display = 'block';
            introTitle.style.animation = 'introFade 2s ease-in-out forwards';
        }
        setTimeout(() => {
            if (introScreen) {
                introScreen.style.transition = 'opacity 0.8s ease';
                introScreen.style.opacity = '0';
                setTimeout(() => {
                    introScreen.style.display = 'none';
                    showSection('main-page');
                }, 800);
            }
        }, 2500);
    };

    if (!treeVideo) {
        showTitle();
        return;
    }

    treeVideo.pause();

    if (instantSkip) {
        treeVideo.style.display = 'none';
        showTitle();
    } else {
        treeVideo.style.transition = 'opacity 1s ease';
        treeVideo.style.opacity = '0';
        setTimeout(showTitle, 1000);
    }
}

function skipIntroVideo() {
    startIntroTitleSequence(true);
}

function showSection(sectionId) {
    currentState.introDone = true;
    currentState.section = sectionId;
    if (sectionId !== 'member-detail-page') {
        currentState.memberId = null;
        currentState.detailTab = null;
    }
    savePageState();

    const pages = ['main-page', 'names-page', 'member-detail-page'];
    pages.forEach(p => {
        const el = document.getElementById(p);
        if (el && !el.classList.contains('hidden')) {
            el.classList.add('exit-animation');
            setTimeout(() => { el.classList.add('hidden'); el.classList.remove('exit-animation'); }, 300);
        }
    });
    setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
            target.classList.remove('hidden');
            target.classList.add('enter-animation');
            setTimeout(() => target.classList.remove('enter-animation'), 500);
        }
    }, 310);
}

function toggleDetail(type) {
    const story = document.getElementById('detail-story');
    const photos = document.getElementById('detail-photos');
    const target = (type === 'story') ? story : photos;
    const other = (type === 'story') ? photos : story;
    if (!target.classList.contains('hidden')) {
        target.classList.add('exit-animation');
        setTimeout(() => { target.classList.add('hidden'); target.classList.remove('exit-animation'); }, 300);
        currentState.detailTab = null;
    } else {
        if (other) { other.classList.add('hidden'); other.classList.remove('exit-animation'); }
        target.classList.remove('hidden');
        target.classList.add('enter-animation');
        setTimeout(() => target.classList.remove('enter-animation'), 500);
        currentState.detailTab = type;
    }
    savePageState();
}

function zoomPhoto(img) {
    const modal = document.getElementById("photo-modal");
    const modalImg = document.getElementById("modal-img");

    modalImg.src = img.src;
    modal.style.display = "flex";

    setTimeout(() => {
        modal.classList.add("modal-fade-in");
        modalImg.classList.add("animate-fade");
    }, 10);
}

function closeModal() {
    const modal = document.getElementById("photo-modal");
    const modalImg = document.getElementById("modal-img");

    modal.classList.remove("modal-fade-in");
    modalImg.classList.remove("animate-fade");

    setTimeout(() => {
        modal.style.display = "none";
    }, 400);
}

function restorePageState() {
    const saved = getSavedPageState();
    if (!saved || !saved.introDone) return false;

    introTransitionStarted = true;
    currentState = {
        introDone: true,
        section: saved.section || 'main-page',
        pathIds: Array.isArray(saved.pathIds) && saved.pathIds.length > 0 ? saved.pathIds : [familyTree.id],
        memberId: saved.memberId || null,
        detailTab: saved.detailTab || null
    };

    const introScreen = document.getElementById('intro-screen');
    const treeVideo = document.getElementById('tree-video');
    if (treeVideo) {
        treeVideo.pause();
        treeVideo.style.display = 'none';
    }
    if (introScreen) {
        introScreen.style.display = 'none';
    }

    const restoredStack = currentState.pathIds
        .map(id => findMemberById(id))
        .filter(Boolean);
    pathStack = restoredStack.length > 0 ? restoredStack : [familyTree];

    const lastParent = pathStack[pathStack.length - 1];
    renderMembersGrid(lastParent.children || familyTree.children);

    ['main-page', 'names-page', 'member-detail-page'].forEach(id => {
        document.getElementById(id)?.classList.add('hidden');
    });

    let targetSection = currentState.section;
    if (targetSection === 'member-detail-page') {
        const member = findMemberById(currentState.memberId);
        if (member) {
            fillMemberDetail(member);
            document.getElementById('detail-story')?.classList.add('hidden');
            document.getElementById('detail-photos')?.classList.add('hidden');
            if (currentState.detailTab === 'story') {
                document.getElementById('detail-story')?.classList.remove('hidden');
            } else if (currentState.detailTab === 'photos') {
                document.getElementById('detail-photos')?.classList.remove('hidden');
            }
        } else {
            targetSection = 'names-page';
            currentState.section = 'names-page';
        }
    }

    const targetEl = document.getElementById(targetSection);
    if (targetEl) {
        targetEl.classList.remove('hidden');
    }

    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const restored = restorePageState();

    if (!restored) {
        renderMembersGrid(familyTree.children);
        const treeVideo = document.getElementById('tree-video');
        if (treeVideo) {
            treeVideo.addEventListener('ended', () => {
                startIntroTitleSequence(false);
            });
            treeVideo.play().catch(() => {});
        }
    }

    const feedbackForm = document.getElementById('feedbackForm');
    const errorMsg = document.getElementById('form-error-msg');
    if (!feedbackForm || !errorMsg) return;

    const nameInput = feedbackForm.querySelector('input[name="ad_soyad"]');
    const messageInput = feedbackForm.querySelector('textarea[name="mesaj"]');

    const capitalizeEachWordFirstLetter = (text) => {
        return text.replace(/(^|\s+)(\S)/g, (_, space, char) => {
            return space + char.toLocaleUpperCase('az');
        });
    };

    const capitalizeSentenceStarts = (text) => {
        return text.replace(/(^\s*|\.\s+)(\S)/g, (_, prefix, char) => {
            return prefix + char.toLocaleUpperCase('az');
        });
    };

    const clearErrorIfReady = () => {
        const hasName = nameInput && nameInput.value.trim().length > 0;
        const hasMessage = messageInput && messageInput.value.trim().length > 0;
        if (hasName && hasMessage) {
            errorMsg.classList.add('hidden');
        }
    };

    nameInput?.addEventListener('input', () => {
        const start = nameInput.selectionStart;
        const end = nameInput.selectionEnd;
        const formatted = capitalizeEachWordFirstLetter(nameInput.value);
        if (formatted !== nameInput.value) {
            nameInput.value = formatted;
            nameInput.setSelectionRange(start, end);
        }
        clearErrorIfReady();
    });

    messageInput?.addEventListener('input', () => {
        const start = messageInput.selectionStart;
        const end = messageInput.selectionEnd;
        const formatted = capitalizeSentenceStarts(messageInput.value);
        if (formatted !== messageInput.value) {
            messageInput.value = formatted;
            messageInput.setSelectionRange(start, end);
        }
        clearErrorIfReady();
    });

    feedbackForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const hasName = nameInput && nameInput.value.trim().length > 0;
        const hasMessage = messageInput && messageInput.value.trim().length > 0;

        if (!hasName || !hasMessage) {
            if (!hasMessage && hasName) {
                errorMsg.textContent = '⚠ Fikirlərinizi yazmağı unutdunuz!';
                errorMsg.classList.remove('hidden');
                messageInput?.focus();
            } else {
                errorMsg.textContent = '⚠ Adınızı Yazmağı Unutdunuz';
                errorMsg.classList.remove('hidden');
                nameInput?.focus();
            }
            return;
        }

        errorMsg.classList.add('hidden');

        const submitBtn = feedbackForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.textContent : 'Göndər';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Göndərilir...';
        }

        try {
            const response = await fetch(feedbackForm.action, {
                method: feedbackForm.method || 'POST',
                body: new FormData(feedbackForm),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                feedbackForm.reset();
                showCustomAlert('Fikirləriniz uğurla göndərildi! Ən qısa zamanda dəyərləndirilərək cavablandırılacaqdır. Təşəkkür edirik.', 'success');
            } else {
                showCustomAlert('Göndərim zamanı xəta baş verdi. Zəhmət olmasa yenidən cəhd edin.', 'error');
            }
        } catch (err) {
            showCustomAlert('İnternet bağlantısını yoxlayın və yenidən cəhd edin.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        }
    });
});
