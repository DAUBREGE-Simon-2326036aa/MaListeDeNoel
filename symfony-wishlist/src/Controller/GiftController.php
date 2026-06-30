<?php

namespace App\Controller;

use App\Entity\Gift;
use App\Repository\WishlistRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[Route('/api/wishlists/{wishlistId}/gifts')]
#[IsGranted('ROLE_USER')]
class GiftController extends AbstractController
{
    #[Route('', name: 'gift_create', methods: ['POST'])]
    public function create(
        int $wishlistId,
        Request $request,
        WishlistRepository $wishlistRepo,
        EntityManagerInterface $em
    ): JsonResponse {
        $wishlist = $wishlistRepo->find($wishlistId);

        if (!$wishlist || $wishlist->getOwner() !== $this->getUser()) {
            return $this->json(['error' => 'Liste introuvable ou accès refusé'], 403);
        }

        $data = json_decode($request->getContent(), true);

        if (empty($data['name'])) {
            return $this->json(['error' => 'Le nom du cadeau est requis'], 422);
        }

        $gift = new Gift();
        $gift->setName($data['name']);
        $gift->setUrl($data['url'] ?? null);
        $gift->setImageUrl($data['imageUrl'] ?? null);
        $gift->setPrice(isset($data['price']) ? (float) $data['price'] : null);
        $gift->setDescription($data['description'] ?? null);
        $gift->setWishlist($wishlist);

        $em->persist($gift);
        $em->flush();

        return $this->json($gift, 201, [], [
            'groups' => ['gift:read'],
            'enable_max_depth' => true,
        ]);
    }

    #[Route('/{id}', name: 'gift_update', methods: ['PUT', 'PATCH'])]
    public function update(
        int $wishlistId,
        Gift $gift,
        Request $request,
        WishlistRepository $wishlistRepo,
        EntityManagerInterface $em
    ): JsonResponse {
        $wishlist = $wishlistRepo->find($wishlistId);

        if (!$wishlist || $wishlist->getOwner() !== $this->getUser()) {
            return $this->json(['error' => 'Accès refusé'], 403);
        }

        $data = json_decode($request->getContent(), true);

        if (!empty($data['name']))
            $gift->setName($data['name']);
        if (array_key_exists('url', $data))
            $gift->setUrl($data['url']);
        if (array_key_exists('imageUrl', $data))
            $gift->setImageUrl($data['imageUrl']);
        if (array_key_exists('price', $data))
            $gift->setPrice($data['price'] ? (float) $data['price'] : null);
        if (array_key_exists('description', $data))
            $gift->setDescription($data['description']);

        $em->flush();
        return $this->json($gift, 200, [], [
            'groups' => ['gift:read'],
            'enable_max_depth' => true,
        ]);
    }

    #[Route('/{id}', name: 'gift_delete', methods: ['DELETE'])]
    public function delete(
        int $wishlistId,
        Gift $gift,
        WishlistRepository $wishlistRepo,
        EntityManagerInterface $em
    ): JsonResponse {
        $wishlist = $wishlistRepo->find($wishlistId);

        if (!$wishlist || $wishlist->getOwner() !== $this->getUser()) {
            return $this->json(['error' => 'Accès refusé'], 403);
        }

        $em->remove($gift);
        $em->flush();
        return $this->json(null, 204);
    }
}