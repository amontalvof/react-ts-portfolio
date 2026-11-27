import styled from 'styled-components';
import {
    BLACK_RGBA,
    LIGHT_BLUE,
    LIGHT_BLUE_TRANSPARENT,
    WHITE,
    WHITE_RGBA,
    WHITE_TRANSPARENT,
} from '../../constants/colors';
import shouldForwardProp from '../../helpers/shouldForwardProp';

export const StyledHeader = styled.header`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 70px;
    padding: 1.3rem 10%;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 100;
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 70px;
        background-color: ${BLACK_RGBA};
        backdrop-filter: blur(50px);
        z-index: -1;
    }
`;

interface INavProps {
    isOpen: boolean;
}

export const StyledNav = styled.nav.withConfig({
    shouldForwardProp,
})<INavProps>`
    a {
        font-size: 1.1rem;
        color: ${WHITE_RGBA};
        text-decoration: none;
        font-weight: 500;
        margin-left: 2.5rem;
        transition: 0.1s ease;
        &:hover {
            color: ${WHITE};
            opacity: 1;
            cursor: pointer;
        }
    }

    @media (max-width: 768px) {
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        height: ${(props) => (props.isOpen ? '18.7rem' : '0')};
        background-color: ${BLACK_RGBA};
        backdrop-filter: blur(50px);
        box-shadow: 0 0.5rem 1rem ${BLACK_RGBA};
        overflow: hidden;
        transition: 0.3s ease;

        a {
            display: block;
            margin: 1.5rem 0;
            text-align: center;
            opacity: ${(props) => (props.isOpen ? '1' : '0')};
            transform: ${(props) =>
                props.isOpen ? 'translateY(0)' : 'translateY(-50px)'};
        }
    }
`;

interface IStyledAnchorProps {
    index: number;
    isActive: boolean;
}

// `&&` raises specificity above StyledNav's `a { color }` rule.
export const StyledAnchor = styled.a.withConfig({
    shouldForwardProp,
})<IStyledAnchorProps>`
    && {
        position: relative;
        color: ${(props) => (props.isActive ? WHITE : WHITE_RGBA)};
        text-shadow: ${(props) =>
            props.isActive ? `0 0 0.75rem ${LIGHT_BLUE_TRANSPARENT}` : 'none'};
    }
    &&:hover {
        color: ${WHITE};
        text-shadow: 0 0 0.5rem
            ${(props) =>
                props.isActive ? LIGHT_BLUE_TRANSPARENT : WHITE_TRANSPARENT};
    }

    /* Underline that grows from the center when the link becomes active. */
    &::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: -6px;
        height: 3px;
        border-radius: 3px;
        background-color: ${LIGHT_BLUE};
        transform: scaleX(${(props) => (props.isActive ? 1 : 0)});
        transition: transform 0.3s ease;
    }

    @media (max-width: 768px) {
        /* Staggers the links as the mobile menu opens. */
        transition-delay: ${(props) => `calc(0.05s * ${props.index}) !important`};

        && {
            color: ${(props) => (props.isActive ? LIGHT_BLUE : WHITE_RGBA)};
            text-shadow: none;
        }
        &::after {
            display: none;
        }
    }
`;
