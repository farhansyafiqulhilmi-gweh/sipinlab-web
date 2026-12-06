import api from './api'

const authService = {
  login(credentials) {
    return api.post('/login', {
      ...credentials,
      device_name: 'sipinlab-web',
    })
  },

  logout() {
    return api.post('/logout')
  },

  getMe() {
    return api.get('/me')
  },
}

export default authService
