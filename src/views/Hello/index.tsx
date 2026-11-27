import { Element } from 'react-scroll';
import {
    StyledSection,
    StyledSectionText,
    StyledSectionTitle,
} from '../../components/GlobalStyledComponents';
import TypedName from '../../components/TypedName';
import { LeftSection } from './styles';
import RenderIf from '../../components/RenderIf';
import BackgroundAnimation from '../../assets/icons/BackgroundAnimation';
import useMediaQuery from '../../hooks/useMediaQuery';

const Hello = () => {
    const isLarge = useMediaQuery('(min-width: 769px)');

    return (
        <StyledSection grid>
            <StyledSection
                noPadding
                row
                breakpoints={{
                    md: '768px',
                    sm: '480px',
                }}
            >
                <Element name="hello">
                    <LeftSection>
                        <StyledSectionTitle
                            main
                            breakpoints={{
                                md: '768px',
                                sm: '480px',
                            }}
                        >
                            <TypedName />
                        </StyledSectionTitle>
                        <StyledSectionText>
                            Full-Stack Developer and Team Lead with 9+ years of
                            experience building scalable web applications with
                            TypeScript, React, Node.js, and GraphQL, and
                            serverless backends on AWS (Lambda, AppSync,
                            DynamoDB, SQS, Cognito). Proficient in JavaScript
                            and TypeScript, with a focus on clean, maintainable
                            code.
                        </StyledSectionText>
                    </LeftSection>
                </Element>
            </StyledSection>
            <RenderIf isTrue={isLarge}>
                <BackgroundAnimation />
            </RenderIf>
        </StyledSection>
    );
};

export default Hello;
