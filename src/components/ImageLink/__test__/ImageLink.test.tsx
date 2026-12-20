import { render, screen, within } from '@testing-library/react';
import { ImageLink } from '../ImageLink';
import sjsuLogo from '../../../images/sjsuLogo.png';
import styles from '../__styles__/ImageLink.module.scss';

const { photo } = styles as Record<'photo', string>;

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
});
