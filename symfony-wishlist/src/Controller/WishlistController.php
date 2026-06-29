<?php

namespace App\Controller;

use App\Entity\Wishlist;
use App\Repository\WishlistRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\IsGranted;

#[Route('/api/wishlists')]
#[IsGranted('ROLE_USER')]
class WishlistController extends AbstractController
{
    #[Route('', name: 'wishlist_index', methods: ['GET'])]
    public function index(WishlistRepository $repo): JsonResponse
    {
        $wishlists = $repo->findBy(['owner' => $this->getUser()]);
        return $this->json($wishlists, 200, [], ['groups' => ['wishlist:read']]);
    }

    #[Route('', name: 'wishlist_create', methods: ['POST'])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        if (empty($data['name'])) {
            return $this->json(['error' => 'Le nom est requis'], 422);
        }

        $wishlist = new Wishlist();
        $wishlist->setName($data['name']);
        $wishlist->setOwner($this->getUser());

        $em->persist($wishlist);
        $em->flush();

        return $this->json($wishlist, 201, [], ['groups' => ['wishlist:read']]);
    }

    #[Route('/{id}', name: 'wishlist_show', methods: ['GET'])]
    public function show(Wishlist $wishlist): JsonResponse
    {
        if ($wishlist->getOwner() !== $this->getUser()) {
            return $this->json(['error' => 'Accès refusé'], 403);
        }
        return $this->json($wishlist, 200, [], ['groups' => ['wishlist:read']]);
    }

    #[Route('/{id}', name: 'wishlist_update', methods: ['PUT', 'PATCH'])]
    public function update(Wishlist $wishlist, Request $request, EntityManagerInterface $em): JsonResponse
    {
        if ($wishlist->getOwner() !== $this->getUser()) {
            return $this->json(['error' => 'Accès refusé'], 403);
        }

        $data = json_decode($request->getContent(), true);
        if (!empty($data['name'])) {
            $wishlist->setName($data['name']);
        }

        $em->flush();
        return $this->json($wishlist, 200, [], ['groups' => ['wishlist:read']]);
    }

    #[Route('/{id}', name: 'wishlist_delete', methods: ['DELETE'])]
    public function delete(Wishlist $wishlist, EntityManagerInterface $em): JsonResponse
    {
        if ($wishlist->getOwner() !== $this->getUser()) {
            return $this->json(['error' => 'Accès refusé'], 403);
        }

        $em->remove($wishlist);
        $em->flush();
        return $this->json(null, 204);
    }
}