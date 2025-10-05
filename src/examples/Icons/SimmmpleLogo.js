/*!

=========================================================
* Vision UI Free React - v1.0.0
=========================================================

* Product Page: https://www.creative-tim.com/product/vision-ui-free-react
* Copyright 2021 Creative Tim (https://www.creative-tim.com/)
* Licensed under MIT (https://github.com/creativetimofficial/vision-ui-free-react/blob/master LICENSE.md)

* Design and Coded by Simmmple & Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";
import logo from "assets/images/logo_wl.png"; // ✅ ضيفي الاستيراد ده

function SimmmpleLogo({ size }) {
  return (
    <img
      src={logo}
      alt="App Logo"
      width={size}
      height={size}
      style={{ objectFit: "contain" }}
    />
  );
}

// Setting default props
SimmmpleLogo.defaultProps = {
  size: "32px", // تقدري تغيريه زي ما تحبي
};

// Prop types
SimmmpleLogo.propTypes = {
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

export default SimmmpleLogo;
