import NextLink from "next/link";
import { Box, Grid, Text } from "@chakra-ui/react";
import { Img } from "../Img";
import { ChA } from "../primitives";

export type StepTile = { title: string; text: string; detail: string; href: string; cta: string; image: string };

const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

/**
 * "Connect card": portrait photo tiles stretched across the full content
 * width. Only the title shows at rest; the one-line description slides up on
 * hover / keyboard focus. Touch devices (no hover) always show it.
 */
export function StepTiles({ tiles }: { tiles: readonly StepTile[] }) {
  return (
    <Grid
      as="ul"
      listStyle="none"
      m="0"
      p="0"
      templateColumns={{ base: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }}
      gap={{ base: "3", md: "5", lg: "6" }}
    >
      {tiles.map((t) => (
        <Box as="li" key={t.title}>
          <ChA
            asChild
            position="relative"
            display="flex"
            flexDirection="column"
            justifyContent="flex-end"
            aspectRatio="5 / 7"
            p={{ base: "4", md: "6" }}
            borderRadius="6px"
            overflow="hidden"
            bg="night.900"
            color="fg.inverted"
            textDecoration="none"
            css={{
              "& img": { transition: `transform 400ms ${ease}` },
              "&:hover img, &:focus-visible img": { transform: "scale(1.04)" },
              "@media (hover: hover)": {
                "& [data-reveal]": { gridTemplateRows: "0fr", opacity: 0 },
                "&:hover [data-reveal], &:focus-visible [data-reveal]": { gridTemplateRows: "1fr", opacity: 1 },
              },
            }}
          >
            <NextLink href={t.href}>
              <Img slot={t.image} sizes="(min-width: 1024px) 25vw, 50vw" decorative />
              <Box position="absolute" inset="0" bgGradient="to-b" gradientFrom="rgba(28, 23, 38, 0) 40%" gradientTo="rgba(28, 23, 38, 0.85)" aria-hidden="true" />
              <Text position="relative" fontFamily="heading" fontWeight="600" fontSize={{ base: "1.125rem", md: "1.5rem" }} lineHeight="normal">
                {t.title}
              </Text>
              <Box
                data-reveal=""
                position="relative"
                display="grid"
                gridTemplateRows="1fr"
                transition={`grid-template-rows 350ms ${ease}, opacity 250ms ease`}
                css={{ "@media (prefers-reduced-motion: reduce)": { transition: "opacity 150ms ease" } }}
              >
                <Box overflow="hidden">
                  <Text pt="1" fontSize={{ base: "0.875rem", md: "1rem" }} lineHeight="1.4" opacity={0.85}>
                    {t.text}
                  </Text>
                </Box>
              </Box>
            </NextLink>
          </ChA>
        </Box>
      ))}
    </Grid>
  );
}
