import router from '@adonisjs/core/services/router'
const ClassGroupsController = () => import('#controllers/class_groups_controller')
const CoursesController = () => import('#controllers/courses_controller')
const TeachersController = () => import('#controllers/teachers_controller')
const StudentsController = () => import('#controllers/students_controller')
const PostsController = () => import('#controllers/posts_controller')
const TodoListsController = () => import('#controllers/todo_lists_controller')

router.get('/', [TodoListsController, 'getTodoList'])
router.resource('posts', PostsController).params({ posts: 'slug' }).apiOnly().except(['destroy'])

router.resource('students', StudentsController).apiOnly()
router.resource('teachers', TeachersController).apiOnly()
router.resource('courses', CoursesController).apiOnly()
router.resource('class_groups', ClassGroupsController).apiOnly()
