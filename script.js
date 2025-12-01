// Загружаем список фильмов
async function loadMovies() {
    try {
        const response = await fetch('videos.json');
        const data = await response.json();
        displayMovies(data.movies);
    } catch (error) {
        console.error('Ошибка загрузки фильмов:', error);
    }
}

// Показываем фильмы на странице
function displayMovies(movies) {
    const container = document.getElementById('moviesList');
    
    movies.forEach(movie => {
        const movieCard = `
            <div class="movie-card">
                <video controls poster="${movie.thumbnail}">
                    <source src="${movie.videoUrl}" type="video/mp4">
                    Ваш браузер не поддерживает видео.
                </video>
                <h3 class="movie-title">${movie.title}</h3>
                <p>${movie.description}</p>
            </div>
        `;
        container.innerHTML += movieCard;
    });
}

// Запускаем при загрузке страницы
document.addEventListener('DOMContentLoaded', loadMovies);