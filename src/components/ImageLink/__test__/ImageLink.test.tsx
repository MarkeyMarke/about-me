import { render, screen, within } from '@testing-library/react';
import { ImageLink } from '../ImageLink';
import sjsuLogo from '../../../images/sjsuLogo.png';
import styles from '../__styles__/ImageLink.module.scss';

const { photo, loading, missing, fadeIn } = styles as Record<
    'photo' | 'loading' | 'missing' | 'fadeIn',
    string
>;

const circleOf = (link: HTMLElement) => link.parentElement;

describe('ImageLink', () => {
    test('render content', () => {
        const { container } = render(
            <ImageLink
                href="#anHref"
                subText="Sub text"
                image={sjsuLogo}
                imageAltText="Alt text"
            />,
        );
        const link = screen.getByRole('link');
        expect(link).toHaveAttribute('href', '#anHref');
        expect(within(link).getByRole('img')).toHaveAttribute(
            'alt',
            'Alt text',
        );
        expect(container).toHaveTextContent('Sub text');
    });

    test('fill the circle with a photo', () => {
        const { unmount } = render(
            <ImageLink
                href="#anHref"
                image={sjsuLogo}
                imageAltText="Avatar"
                imageFit="photo"
            />,
        );
        expect(screen.getByRole('img')).toHaveClass(photo);
        unmount();

        render(
            <ImageLink href="#anHref" image={sjsuLogo} imageAltText="Logo" />,
        );
        expect(screen.getByRole('img')).not.toHaveClass(photo);
    });

    test('shimmer while there is no image yet', () => {
        render(
            <ImageLink
                href="#profile"
                imageAltText="Avatar"
                imageStatus="loading"
            />,
        );

        expect(
            circleOf(screen.getByRole('link', { name: 'Avatar' })),
        ).toHaveClass(loading);
    });

    test('fade the image in when asked', () => {
        render(
            <ImageLink
                href="#profile"
                image="avatar.png"
                imageAltText="Avatar"
                imageFadeIn
            />,
        );

        expect(screen.getByRole('img')).toHaveClass(fadeIn);
    });

    test('keep the link named while no image is chosen yet', () => {
        render(
            <ImageLink
                href="#profile"
                imageAltText="Avatar"
                imageStatus="loading"
            />,
        );

        const link = screen.getByRole('link', { name: 'Avatar' });
        expect(link.querySelector('img')).not.toBeInTheDocument();
        expect(circleOf(link)).toHaveClass(loading);
    });

    test('show a plain disc when there is no image to show', () => {
        render(
            <ImageLink
                href="#profile"
                image="broken.png"
                imageAltText="Avatar"
                imageStatus="missing"
            />,
        );

        const link = screen.getByRole('link', { name: 'Avatar' });
        expect(link.querySelector('img')).not.toBeInTheDocument();
        expect(circleOf(link)).toHaveClass(missing);
        expect(circleOf(link)).not.toHaveClass(loading);
    });

    test('show an image without fading it in by default', () => {
        render(
            <ImageLink href="#anHref" image={sjsuLogo} imageAltText="Logo" />,
        );

        expect(screen.getByRole('img')).not.toHaveAttribute('class');
    });
});
