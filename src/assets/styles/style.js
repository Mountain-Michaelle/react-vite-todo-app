import styled, {createGlobalStyle } from 'styled-components'

export const theme = {
    colors:{
        bg:'#f3f2ee',
        surface:'#ffffff',
        text: '#1dd1cla',
        muted: '#6e6b67',
        accent: '#d35400',
    },
    radius:{
        md:'14px',
        lg: '22px',
    },
    breakpoints:{
        sm:'450px',
        md: '940px',
        lg: '`1900px',
    }
}

export const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: "Poppins", "Segoe UI", sans-serif;
    border: '1px solid red';
    background: "black";
    color: ${theme.colors.text};
  }`

export const Container = styled.div`
width: min(1100px, 92%);
margin: 0 auto; 
padding: 28px 0 72px;
`

export const Page = styled.div`
  min-height: 100vh;
  background:
    radial-gradient(1000px 600px at 20% -10%, rgba(211, 84, 0, 0.15), transparent 60%),
    radial-gradient(900px 700px at 100% 0%, rgba(45, 125, 91, 0.14), transparent 60%),
    ${(props) => props.theme.colors.bg};
`

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  border-radius: ${(props) => props.theme.radius.lg};
  background: ${(props) => props.theme.colors.surface};
  position: sticky;
  top: 18px;
  z-index: 10;

  @media (max-width: ${(props) => props.theme.breakpoints.md}) {
    flex-wrap: wrap;
    gap: 12px;
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  font-size: 1.2rem;
`

export const BrandDot = styled.span`
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: ${theme.colors.accent};
  display: inline-block;
`

export const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;

  @media (max-width: ${theme.breakpoints.md}) {
    width: 100%;
    flex-direction: column;
    align-items: flex-start;
    padding: 12px 0 4px;
    display: ${(props) => (props.$open ? 'flex' : 'none')};
  }
`

export const NavLink = styled.a`
  text-decoration: none;
  color: ${theme.colors.muted};
  font-weight: 500;

  &:hover {
    color: ${theme.colors.accent};
  }
`

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: ${(props) => props.theme.breakpoints.md}) {
    width: 100%;
    justify-content: space-between;
  }
`

export const Hamburger = styled.button`
  border: none;
  background: #f4efe9;
  border-radius: 10px;
  padding: 8px 10px;
  cursor: pointer;
  display: none;

  @media (max-width: ${theme.breakpoints.md}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }
`