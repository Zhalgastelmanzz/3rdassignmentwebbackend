require('dotenv').config();  // Для загрузки переменных окружения 
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Blog = require('./models/Blog');  // Импорт модели Blog

const app = express(); // Экземпляр приложения должен быть до всех остальных операций
const PORT = process.env.PORT || 3000;  // Порт по умолчанию 3000

// Парсинг JSON тела запросов
app.use(bodyParser.json());

// Подключение к базе данных MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
  })
  .catch(err => {
    console.log('MongoDB connection error:', err);
  });

// Подключение статики для отображения index.html
app.use(express.static('public')); // Теперь здесь это правильно

// Простой роут для проверки
app.get('/', (req, res) => {
  res.send('Hello from the blog API');
});

// Создание нового поста
app.post('/blogs', async (req, res) => {
  try {
    const { title, body, author } = req.body;
    const newBlog = new Blog({ title, body, author });
    await newBlog.save();
    res.status(201).json(newBlog);
  } catch (err) {
    res.status(400).json({ message: 'Error creating blog post', error: err });
  }
});

// Получение всех постов
app.get('/blogs', async (req, res) => {
  try {
    const blogs = await Blog.find();
    res.status(200).json(blogs);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching blogs', error: err });
  }
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use((err, req, res, next) => {
  res.status(500).json({ message: 'Unexpected server error' });
});
const blogRoutes = require('./routes/blogRoutes');
app.use('/blogs', blogRoutes);
