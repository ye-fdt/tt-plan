import React, { Component } from "react";
import { connect } from "react-redux";
import AppContext from "app/AppContext";
import { FuseUtils, withRouter } from "@fuse";
import { matchRoutes } from "react-router-dom";
import history from "../../@history";

type State = {
  accessGranted: boolean;
  routes: any[];
};

/**
 * Authorization
 */
class Authorization extends Component<Object, State> {
  constructor(props: Readonly<Object>, context: State) {
    super(props);
    const { routes } = context;
    this.state = {
      accessGranted: true,
      routes,
    };
  }

  componentDidMount() {
    if (!this.state.accessGranted) {
      this.redirectRoute();
    }
  }

  componentDidUpdate() {
    if (!this.state.accessGranted) {
      this.redirectRoute();
    }
  }

  static getDerivedStateFromProps(props: any, state: State) {
    const { location, userRole } = props;
    const { pathname } = location;

    const matched = matchRoutes(state.routes, pathname);

    return {
      accessGranted: matched
        ? // @ts-ignore
          FuseUtils.hasPermission(matched[0]?.route.auth, userRole)
        : false,
    };
  }

  shouldComponentUpdate(nextProps: Object, nextState: State) {
    return nextProps && nextState.accessGranted !== this.state.accessGranted;
  }

  redirectRoute() {
    const { location, userRole }: any = this.props;
    const pathname = location && location.pathname ? location.pathname : "";

    /*
       User is guest
       Redirect to Login Page
      */
    if (!userRole[0]) {
      history.push("/login");
    } else {
      /*
        User is member
        User must be on unAuthorized page or just logged in
        Redirect to dashboard or redirectUrl
      */
      /*
        User is member
        User must be on unAuthorized page or just logged in
        Redirect to dashboard or redirectUrl
      */
      if (this.state.accessGranted) {
        history.push({
          pathname: "/profile",
          // @ts-ignore-file
          state: { redirectUrl: pathname },
        });
      } else {
        const matched = matchRoutes(this.state.routes, pathname);
        if (!matched) {
          history.push({
            pathname: "/error-404",
            // @ts-ignore-file
            state: { redirectUrl: pathname },
          });
        }
      }
    }
  }

  render() {
    // console.info('Fuse Authorization rendered', accessGranted);
    // @ts-ignore
    return <React.Fragment>{this.props.children}</React.Fragment>;
  }
}

function mapStateToProps({ user }: any) {
  return {
    userRole: user.roles,
  };
}

Authorization.contextType = AppContext;

export default withRouter(
  connect(mapStateToProps)(Authorization as any)
) as any;
