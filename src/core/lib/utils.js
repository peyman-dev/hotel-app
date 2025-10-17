
const authRoutes = ['login', 'register']

export const getAuthMethod = () => {
    const pathname = window.location.pathname
    const method = pathname.split('/')[2]

    return method
}

export const isUserInCorrectAuthRoute = () => {
  const method = getAuthMethod()
  return authRoutes.includes(method)
};

export const renderPage = ({loginPage, registerPage}) => {
    const method = getAuthMethod() 

    if (method == "login") return loginPage;
    else return registerPage
}