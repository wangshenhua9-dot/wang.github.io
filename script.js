// 移动端菜单切换
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = menuBtn.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
});

// 菜谱筛选功能
const filterBtns = document.querySelectorAll('.filter-btn');
const recipeCards = document.querySelectorAll('.recipe-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 更新按钮样式
        filterBtns.forEach(b => {
            b.classList.remove('active', 'bg-primary', 'text-white');
            b.classList.add('bg-gray-200');
        });
        btn.classList.add('active', 'bg-primary', 'text-white');
        btn.classList.remove('bg-gray-200');
        
        const filter = btn.getAttribute('data-filter');
        
        // 筛选菜谱
        recipeCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
                // 添加动画效果
                setTimeout(() => {
                    card.classList.add('fade-in');
                }, 50);
            } else {
                card.style.display = 'none';
                card.classList.remove('fade-in');
            }
        });
    });
});

// 搜索功能
const searchBtn = document.getElementById('searchBtn');
const searchInput = document.getElementById('searchInput');

function searchRecipes() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        // 如果搜索为空，显示所有菜谱
        recipeCards.forEach(card => {
            card.style.display = 'block';
        });
        return;
    }
    
    // 搜索菜谱
    recipeCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchTerm) || description.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

searchBtn.addEventListener('click', searchRecipes);
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchRecipes();
    }
});

// 加载更多功能
const loadMoreBtn = document.getElementById('loadMore');
let isLoading = false;

loadMoreBtn.addEventListener('click', () => {
    if (isLoading) return;
    
    isLoading = true;
    loadMoreBtn.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i> 加载中...';
    
    // 模拟加载延迟
    setTimeout(() => {
        // 这里可以添加更多菜谱卡片
        loadMoreBtn.innerHTML = '没有更多菜谱了';
        loadMoreBtn.disabled = true;
        loadMoreBtn.classList.add('opacity-50', 'cursor-not-allowed');
        isLoading = false;
    }, 1500);
});
    