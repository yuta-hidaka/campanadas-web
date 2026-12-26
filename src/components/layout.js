import React from "react"
import { Link } from "gatsby"

const Layout = ({ location, title, children }) => {
  const rootPath = `${__PATH_PREFIX__}/`
  const isRootPath = location.pathname === rootPath
  let header

  if (isRootPath) {
    header = (
      <h1 className="main-heading">
        <Link to="/">{title}</Link>
      </h1>
    )
  } else {
    header = (
      <Link className="header-link-home" to="/">
        {title}
      </Link>
    )
  }

  return (
    <div className="global-wrapper" data-is-root-path={isRootPath}>
      <header className="global-header">{header}</header>
      <main>{children}</main>
      <footer>
        <nav aria-label="Legal and support">
          <Link to="/privacy/">Privacy · Privacidad · プライバシー</Link>
          {" · "}
          <Link to="/terms/">Terms · Condiciones · 利用規約</Link>
          {" · "}
          <Link to="/support/">Support · Ayuda · サポート</Link>
        </nav>
        © {new Date().getFullYear()}, Campanadas By -Yuta Hidaka-
      </footer>
    </div>
  )
}

export default Layout
