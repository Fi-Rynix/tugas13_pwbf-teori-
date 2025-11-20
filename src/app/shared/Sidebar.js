import React, { Component } from 'react';
import { Link, withRouter } from 'react-router-dom';
import { Collapse } from 'react-bootstrap';
import { Trans } from 'react-i18next';

class Sidebar extends Component {

  state = {
    generalPagesMenuOpen: false,
  };

  toggleMenuState(menuState) {
    this.setState(prev => ({
      [menuState]: !prev[menuState]
    }));
  }

  componentDidUpdate(prevProps) {
    if (this.props.location !== prevProps.location) {
      this.onRouteChanged();
    }
  }

  onRouteChanged() {
    document.querySelector('#sidebar').classList.remove('active');

    // Reset semua state
    this.setState({
      generalPagesMenuOpen: false,
    });

    // Auto-expand jika path cocok
    if (this.isPathActive('/general-pages')) {
      this.setState({ generalPagesMenuOpen: true });
    }
  }

  render () {
    return (
      <nav className="sidebar sidebar-offcanvas" id="sidebar">
        <ul className="nav">

          {/* Dashboard */}
          <li className={ this.isPathActive('/dashboard') ? 'nav-item active' : 'nav-item' }>
            <Link className="nav-link" to="/dashboard">
              <span className="menu-title"><Trans>Dashboard</Trans></span>
              <i className="mdi mdi-home menu-icon"></i>
            </Link>
          </li>

          {/* General Pages */}
          <li className={ this.isPathActive('/general-pages') ? 'nav-item active' : 'nav-item' }>
            <div
              className={ this.state.generalPagesMenuOpen ? 'nav-link menu-expanded' : 'nav-link' }
              onClick={() => this.toggleMenuState('generalPagesMenuOpen')}
              data-toggle="collapse"
            >
              <span className="menu-title"><Trans>General Pages</Trans></span>
              <i className="menu-arrow"></i>
              <i className="mdi mdi-medical-bag menu-icon"></i>
            </div>
            <Collapse in={this.state.generalPagesMenuOpen}>
              <ul className="nav flex-column sub-menu">
                <li className="nav-item">
                  <Link
                    className={this.isPathActive('/general-pages/blank-page') ? 'nav-link active' : 'nav-link'}
                    to="/general-pages/blank-page"
                  >
                    <Trans>Blank Page</Trans>
                  </Link>
                </li>
              </ul>
            </Collapse>
          </li>

        </ul>
      </nav>
    );
  }

  isPathActive(path) {
    return this.props.location.pathname.startsWith(path);
  }

  componentDidMount() {
    this.onRouteChanged();
  }
}

export default withRouter(Sidebar);
